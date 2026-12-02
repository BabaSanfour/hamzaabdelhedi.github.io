require_relative '../../scripts/lib/topic_taxonomy'

Jekyll::Hooks.register :site, :post_read do |site|
  registry = WebsiteTopics::Registry.new(site.data.fetch('topics'))
  site.config['topic_registry'] = registry
  documents = site.collections.values.flat_map(&:docs) + site.pages
  documents.each { |doc| registry.enrich(doc.data, doc.path) }
  visit = lambda do |value, path|
    case value
    when Array
      value.each_with_index { |child, i| visit.call(child, "#{path}[#{i}]") }
    when Hash
      value.each.to_a.each { |key, child| visit.call(child, "#{path}.#{key}") }
      registry.enrich(value, path)
    end
  end
  site.data.each { |name, value| visit.call(value, "_data/#{name}") unless %w[topics i18n qc tn].include?(name) }
  publication_ids = site.collections.fetch('publications').docs.flat_map { |doc| doc.data.dig('taxonomy', 'keywords', 'ids') || [] }
  site.data['publication_topic_options'] = registry.options(publication_ids)
  news_ids = site.data.fetch('updates').flat_map do |news|
    %w[tags category].flat_map { |field| news.dig('taxonomy', field, 'ids') || [] }
  end.uniq
  site.data['news_topic_options'] = news_ids.map { |id| registry.terms.fetch(id) }.sort_by { |t| t['label'].downcase }
  site.data['topic_aliases'] = registry.aliases
  site.data['topic_labels'] = registry.terms.transform_values { |term| term['label'] }
  %w[qc tn].each do |loc|
    loc_terms = site.data.dig(loc, 'topics', 'terms') || {}
    loc_pills = site.data.dig('i18n', loc, 'updates') || {}
    site.data["topic_labels_#{loc}"] = registry.terms.each_with_object({}) do |(id, term), out|
      out[id] = loc_pills["pill_#{id}"] || loc_terms.dig(id, 'label') || term['label']
    end
  end
end

module WebsiteTopicFilters
  def topic_id(value)
    registry = @context.registers[:site].config.fetch('topic_registry')
    registry.resolve(value)
  end

  def topic_label(value)
    registry = @context.registers[:site].config.fetch('topic_registry')
    registry.terms.fetch(registry.resolve(value))['label']
  end
end
Liquid::Template.register_filter(WebsiteTopicFilters)
