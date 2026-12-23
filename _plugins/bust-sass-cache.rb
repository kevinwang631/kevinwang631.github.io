require 'digest/md5'

module Jekyll
  # Adds a version to the main stylesheet's URL that changes whenever the site's styles change,
  # so browsers don't keep using an old copy. The `bust_css_cache` filter from jekyll-cache-bust
  # looks in `assets/_sass`, which this site doesn't have, so its version never changes.
  module BustSassCache
    def bust_sass_cache(url)
      source = @context.registers[:site].source
      files = Dir[File.join(source, '_sass', '**', '*.scss')].sort
      files << File.join(source, 'assets', 'css', 'main.scss')
      "#{url}?v=#{Digest::MD5.hexdigest(files.map { |file| File.binread(file) }.join)}"
    end
  end
end

Liquid::Template.register_filter(Jekyll::BustSassCache)
