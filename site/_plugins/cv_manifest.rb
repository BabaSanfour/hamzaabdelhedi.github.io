require 'json'

Jekyll::Hooks.register :site, :post_read do |site|
  manifest_path = File.join(site.source, 'assets', 'files', 'Hamza_Abdelhedi_CV.json')
  next unless File.file?(manifest_path)

  site.data['cv_manifest'] = JSON.parse(File.read(manifest_path))
rescue JSON::ParserError
  site.data['cv_manifest'] = nil
end
