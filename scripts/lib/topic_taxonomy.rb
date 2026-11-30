# Shared by Jekyll and the standalone validation/tests. No Jekyll dependency.
module WebsiteTopics
  class Registry
    attr_reader :terms, :aliases

    def self.key(value)
      value.to_s.unicode_normalize(:nfkc).downcase.strip.gsub(/\s+/, ' ')
    end

    def initialize(data)
      @terms = {}
      @aliases = {}
      @groups = data.fetch('groups', [])
      data.fetch('terms').each do |entry|
        term = entry.dup
        id = term.fetch('id')
        raise "Invalid or duplicate topic ID: #{id}" unless id.match?(/\A[a-z0-9]+(?:-[a-z0-9]+)*\z/) && !@terms.key?(id)
        raise "Missing label for #{id}" if term.fetch('label').to_s.strip.empty?
        @terms[id] = term
        [id, term['label'], term['short_label'], *term.fetch('aliases', [])].compact.each do |name|
          normalized = self.class.key(name)
          other = @aliases[normalized]
          raise "Topic alias collision: #{name} (#{other}, #{id})" if other && other != id
          @aliases[normalized] = id
        end
      end
      @terms.each_value do |term|
        chain = ancestors(term['id'])
        root = @terms.fetch(chain.last)
        raise "Missing group for #{root['id']}" unless root['group']
        term['group'] ||= root['group']
        raise "Unknown topic group: #{term['group']}" if !@groups.empty? && !@groups.include?(term['group'])
        term['depth'] = chain.length - 1
      end
    end

    def resolve(value)
      @aliases.fetch(self.class.key(value)) { raise "Unknown topic #{value.inspect}; register it in site/_data/topics.yml" }
    end

    def ancestors(id, seen = [])
      raise "Topic hierarchy cycle: #{(seen + [id]).join(' -> ')}" if seen.include?(id)
      term = @terms.fetch(id) { raise "Unknown topic parent: #{id}" }
      [id] + (term['parent'] ? ancestors(term['parent'], seen + [id]) : [])
    end

    def expand(values)
      values.flat_map { |value| ancestors(resolve(value)) }.uniq
    end

    def labels(values)
      values.map { |value| @terms.fetch(resolve(value))['label'] }.uniq
    end

    def metadata(values)
      ids = values.map { |value| resolve(value) }.uniq
      expanded = expand(ids)
      {
        'ids' => ids,
        'terms' => ids.map { |id| @terms.fetch(id) },
        'filter_ids' => expanded,
        'labels' => ids.map { |id| @terms.fetch(id)['label'] },
        'filter_labels' => expanded.map { |id| @terms.fetch(id)['label'] },
        'search' => ids.flat_map { |id| t = @terms.fetch(id); [t['label'], t['short_label'], *t.fetch('aliases', [])] }.compact.uniq.join(' ')
      }
    end

    # Include only terms with matching records, with parents before their children.
    def options(values)
      active = expand(values)
      walk = lambda do |parent|
        @terms.values.select { |t| t['parent'] == parent }.sort_by { |t| [@groups.index(t['group']) || @groups.length, t['group'], t['label'].downcase] }.flat_map do |term|
          (active.include?(term['id']) ? [term] : []) + walk.call(term['id'])
        end
      end
      walk.call(nil)
    end

    def enrich(record, context)
      return unless record.is_a?(Hash)
      metadata = {}
      %w[keywords tags methods topic_ids category].each do |field|
        values = record[field]
        values = [values] if field == 'category' && values.is_a?(String)
        next if values.nil? || (field == 'methods' && values.is_a?(Array) && values.all? { |v| v.is_a?(Hash) })
        raise "#{context}: #{field} must be a list of topic names or IDs" unless values.is_a?(Array) && values.all? { |v| v.is_a?(String) }
        metadata[field] = self.metadata(values)
      end
      record['taxonomy'] = metadata unless metadata.empty?
      # Display canonical publication names. Historical post tags stay untouched:
      # their exact spellings are part of existing incoming URLs.
      record['keywords'] = metadata['keywords']['labels'] if metadata['keywords']
    rescue KeyError, RuntimeError => e
      raise "#{context}: #{e.message}"
    end
  end
end
