#!/usr/bin/env ruby
# Validate author-maintained references before building Jekyll.
require 'yaml'
require 'date'
require 'pathname'

root = Pathname(__dir__).parent.join('site')
records = {}
errors = []
load_yaml = ->(text) { YAML.safe_load(text, permitted_classes: [Date, Time], aliases: false) }
{
  'education' => 'education', 'update' => 'updates', 'awards' => 'recognition', 'teaching' => 'teaching',
  'mentoring' => 'mentoring', 'community' => 'community',
  'presentations' => 'presentations', 'software' => 'software'
}.each do |kind, file|
  load_yaml.call(root.join('_data', "#{file}.yml").read).each do |record|
    key = "#{kind}:#{record['id']}"
    errors << "Missing or duplicate ID: #{key}" if record['id'].to_s.empty? || records.key?(key)
    records[key] = record
  end
end
{ 'research' => '_projects', 'publication' => '_publications' }.each do |kind, folder|
  root.join('collections', folder).children.select(&:file?).each do |file|
    record = load_yaml.call(file.read.split('---', 3)[1])
    slug = record.fetch('slug', file.basename(file.extname).to_s)
    records["#{kind}:#{slug}"] = record
  end
end
records.each do |key, record|
  next unless key.start_with?('awards:')
  year = record['year']
  errors << "Invalid award year: #{key}" unless year.is_a?(Integer) && (1900..2100).cover?(year)
  errors << "Missing award date label: #{key}" if record['date_label'].to_s.empty?
  if record['sort_date']
    date = record['sort_date'].to_s
    begin
      raise ArgumentError unless date.match?(/\A\d{4}-\d{2}(-\d{2})?\z/) && date.start_with?("#{year}-")
      Date.iso8601(date.length == 7 ? "#{date}-01" : date)
    rescue ArgumentError
      errors << "Invalid award sort date: #{key} -> #{date}"
    end
  end
end
pairs = []
research = load_yaml.call(root.join('_data/research.yml').read)
direction_ids = []
research.fetch('directions').each do |direction|
  id = direction['id']
  errors << "Missing or duplicate research direction: #{id}" if id.to_s.empty? || direction_ids.include?(id)
  direction_ids << id
  %w[title short_title home_summary summary approach].each { |field| errors << "Missing #{field} for research direction: #{id}" if direction[field].to_s.empty? }
  errors << "Missing questions for research direction: #{id}" if Array(direction['questions']).empty?
  direction.fetch('publication_ids').each do |slug|
    errors << "Unknown publication in direction #{id}: #{slug}" unless records.key?("publication:#{slug}")
  end
  direction.fetch('project_ids').each do |slug|
    errors << "Unknown project in direction #{id}: #{slug}" unless records.key?("research:#{slug}")
  end
end
research.fetch('ordered_ids').each do |slug|
  errors << "Unknown research project: #{slug}" unless records.key?("research:#{slug}")
  unless research['directions'].any? { |direction| direction['project_ids'].include?(slug) }
    errors << "Project has no research direction: #{slug}"
  end
end
edges = load_yaml.call(root.join('_data/connections.yml').read)
edges.each do |edge|
  %w[from to].each { |key| errors << "Unknown reference: #{edge[key]}" unless records.key?(edge[key]) }
  %w[forward reverse].each { |key| errors << "Missing label: #{edge}" if edge[key].to_s.empty? }
  pair = [edge['from'], edge['to']].sort
  errors << "Duplicate or self connection: #{pair}" if pairs.include?(pair) || pair.uniq.size != 2
  pairs << pair
end
records.each_key do |key|
  next unless key.start_with?('awards:')
  unless edges.any? { |edge| edge['to'] == key && edge['from'].start_with?('update:') }
    errors << "Award has no news connection: #{key}"
  end
end
records.each do |key, record|
  next unless key.start_with?('mentoring:')
  errors << "Unknown mentoring status: #{key}" unless %w[ongoing earlier].include?(record['status'])
end
records.each do |key, record|
  next unless key.start_with?('teaching:')
  Array(record['links']).select { |link| link['kind'] == 'slides' }.each do |slide|
    errors << "Missing slide label: #{key}" if slide['label'].to_s.empty? || slide['slide_title'].to_s.empty?
    url = slide['url'].to_s
    errors << "Missing slide file: #{key} -> #{url}" unless url.start_with?('/assets/files/teaching/') && url.end_with?('.pdf', '.pptx') && root.join(url.delete_prefix('/')).file?
  end
end
records.each do |key, record|
  next unless key.start_with?('update:')
  %w[title description category date].each { |field| errors << "Missing #{field}: #{key}" if record[field].to_s.empty? }
  if record['resources_from'] && !records.key?(record['resources_from'])
    errors << "Unknown resource owner: #{key} -> #{record['resources_from']}"
  end
end
resource_ids = []
load_yaml.call(root.join('_data/learning_resources.yml').read).each do |resource|
  id = resource['id']
  errors << "Missing or duplicate learning resource: #{id}" if id.to_s.empty? || resource_ids.include?(id)
  resource_ids << id
  source = records[resource['source']]
  errors << "Unknown learning resource source: #{id} -> #{resource['source']}" if resource['source'] && !source
  errors << "Missing starting link for learning resource: #{id}" if Array(resource['links']).empty?
  Array(resource['links']).each do |link|
    key = link['key']
    found = if link['url']
      link['url'].match?(%r{\Ahttps://}) && !link['label'].to_s.empty?
    elsif resource['source'].to_s.start_with?('publication:')
      key == 'read' || !source&.[](key).to_s.empty?
    else
      Array(source&.[]('links')).any? { |entry| entry['label'] == key && !entry['url'].to_s.empty? }
    end
    errors << "Missing source link: #{id} -> #{key}" unless found
  end
  Array(resource['teaching_ids']).each do |teaching_id|
    target = records["teaching:#{teaching_id}"]
    errors << "Unknown teaching context: #{id} -> #{teaching_id}" unless target && target['setting']
  end
end
placed_resources = ['pca-trajectories', 'cocolab-crash-course']
load_yaml.call(root.join('_data/learning_collections.yml').read).each do |collection|
  Array(collection['entries']).each do |entry|
    Array(entry['resource_ids']).each do |id|
      errors << "Unknown learning resource in collection #{collection['id']}: #{id}" unless resource_ids.include?(id)
      errors << "Learning resource shown more than once: #{id}" if placed_resources.include?(id)
      placed_resources << id
    end
  end
end
(resource_ids - placed_resources).each { |id| errors << "Learning resource missing from collections: #{id}" }
abort errors.join("\n") unless errors.empty?
puts "Content references: PASS (#{edges.size} bidirectional connections, #{records.size} records)"
