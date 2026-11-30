module PublicationLinks
  def self.read_url(record)
    return nil unless record
    value = ->(key) { record[key].to_s.strip.empty? ? nil : record[key].to_s.strip }
    doi = value.call('doi')
    doi = "https://doi.org/#{doi}" if doi && !doi.include?('://')
    value.call('read_url') ||
      (doi if record['status'] == 'published') ||
      value.call('paper_url') || value.call('arxiv_url') ||
      value.call('preprint_url') || doi || value.call('pdf_link')
  end
end

module PublicationLinkFilters
  def publication_read_url(record)
    PublicationLinks.read_url(record)
  end
end
Liquid::Template.register_filter(PublicationLinkFilters)

Jekyll::Hooks.register :site, :post_read do |site|
  site.collections.fetch('publications').docs.each do |publication|
    destination = PublicationLinks.read_url(publication.data)
    raise Jekyll::Errors::FatalException, "Missing reading destination: #{publication.path}" unless destination
    # Preserve incoming URLs as redirects, not duplicate publication pages.
    publication.data['external_url'] = destination
    publication.data['sitemap'] = false
    publication.data['noindex'] = true
    publication.data['citation_url'] = "/assets/citations/#{publication.data.fetch('slug')}.bib"
  end
end

class PublicationCitations < Jekyll::Generator
  safe true
  priority :low

  def generate(site)
    site.collections.fetch('publications').docs.each do |publication|
      next if publication.data['bibtex'].to_s.strip.empty?
      citation = Jekyll::PageWithoutAFile.new(site, site.source, 'assets/citations', "#{publication.data.fetch('slug')}.bib")
      citation.content = publication.data['bibtex']
      citation.data['layout'] = nil
      citation.data['sitemap'] = false
      site.pages << citation
    end
  end
end
