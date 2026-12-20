---
title: "How addictive are Short-form Videos? Simulating Users to Study Addiction Risk and Identify Addictive Content"
collection: publications
category: manuscripts
permalink: /publications/addiction_work/
pdfviewerurl: /publications/addiction_work/pdf-only/
year: 2026
status: 'Under review at The Web Conference'
excerpt: 'Social media agents simulate short- and long-form video users to study addiction-related tendencies and identify addictive content.'
authors: 'Denis Savytski, Stefan Shakeri, Alexandr Volkov, Justin Vaziri, and Zhe Zhao'
citation: 'Denis Savytski, Stefan Shakeri, Alexandr Volkov, Justin Vaziri, and Zhe Zhao. (2026). “How addictive are Short-form Videos? Simulating Users to Study Addiction Risk and Identify Addictive Content.” Manuscript under review at The Web Conference.'
paperurl: '/files/short-form-video-addiction.pdf'
arxiv_timeline: true
share: false
---

Recommendation systems optimized for engagement can keep people watching even when they want to stop. This work studies that mismatch through short-form video addiction, using social media agents to examine both users’ addiction-related tendencies and the characteristics of individual videos.

I built agents that simulate users from their comment histories and evaluated how closely their responses resemble those of real users. By adapting an established addiction questionnaire, I compared 5,000 agents representing short-form and long-form YouTube users, finding higher addiction-related tendencies in the short-form group. These are findings about simulated responses, rather than clinical diagnoses of real users.

To move the analysis from users to videos, I developed a psychologically grounded codebook and manually annotated 500 videos. A classifier built using those annotations and simulated user perspectives achieved 0.807 ROC-AUC. I then applied it to 10,000 YouTube Shorts to study patterns in addiction-related content.

This work is under review at The Web Conference. You can read the latest version included in this repository below.

{% include components/arxiv-timeline.html %}
