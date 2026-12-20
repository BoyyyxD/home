---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

- [About]({{ '/' | relative_url }})
- [Research & publications]({{ '/publications/' | relative_url }})
- [CV (PDF)]({{ '/files/denis-savytski-cv.pdf' | relative_url }})

## Papers

{% include base_path %}
{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}
