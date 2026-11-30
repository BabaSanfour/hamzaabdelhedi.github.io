#!/usr/bin/env ruby
require 'yaml'
require 'date'
require_relative 'lib/topic_taxonomy'

root = File.expand_path('..', __dir__)
registry = WebsiteTopics::Registry.new(YAML.load_file(File.join(root, 'site/_data/topics.yml')))
count = 0
visit = lambda do |value, path|
  case value
  when Array
    value.each_with_index { |child, i| visit.call(child, "#{path}[#{i}]") }
  when Hash
    value.each.to_a.each { |key, child| visit.call(child, "#{path}.#{key}") }
    registry.enrich(value, path)
    count += 1 if value['taxonomy']
  end
end
Dir[File.join(root, 'site/collections/**/*.{md,markdown,html}')].each do |path|
  source = File.read(path)
  frontmatter = source.match(/\A---\s*\n(.*?)\n---/m)&.captures&.first
  next unless frontmatter
  visit.call(YAML.safe_load(frontmatter, permitted_classes: [Date, Time], aliases: true), path)
end
Dir[File.join(root, 'site/_data/*.{yml,yaml}')].each do |path|
  next if File.basename(path) == 'topics.yml'
  visit.call(YAML.safe_load_file(path, permitted_classes: [Date, Time], aliases: true), path)
end
if ARGV.include?('--write-hierarchy')
  lines = ["# Topic hierarchy", "", "Generated from `site/_data/topics.yml`. Regenerate with `ruby scripts/validate-topics.rb --write-hierarchy`.", "", "See [TOPICS.md](TOPICS.md) for editing and filtering rules."]
  group = nil
  registry.options(registry.terms.keys).each do |term|
    if term['group'] != group
      group = term['group']
      lines.concat(['', "## #{group}", ''])
    end
    lines << "#{'  ' * term['depth']}- #{term['label']} — `#{term['id']}`"
  end
  File.write(File.join(root, 'docs/topic-hierarchy.md'), lines.join("\n") + "\n")
end
puts "Topics: PASS (#{registry.terms.size} registered terms; #{count} content records checked)"
