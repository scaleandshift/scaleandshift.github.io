#!/usr/bin/env ruby
#
# Set each post's last-modified date from Git.
#
# `--follow` keeps the history of renamed files. `--diff-filter=M` counts only
# commits that edited the file in place, so creating or moving a post (such as the
# switch to Chirpy) isn't shown as an update.

Jekyll::Hooks.register :posts, :post_init do |post|

  lastmod_date = `git log -1 --follow --diff-filter=M --pretty="%ad" --date=iso -- "#{ post.path }"`.strip

  post.data['last_modified_at'] = lastmod_date unless lastmod_date.empty?

end
