<section id="-portfolio" class="block work" data-portfolio aria-labelledby="project-title">
  <div class="section-top">
    <h2 id="project-title">Selected projects</h2>
    <div class="views" role="group" aria-label="Project layout">
      <button type="button" title="Grid" aria-label="Show all projects in a grid" data-view="grid" aria-pressed="true">{% include icon.html name="tiles" %}</button>
      <button type="button" title="Carousel" aria-label="Browse one project at a time" data-view="carousel" aria-pressed="false">{% include icon.html name="slides" %}</button>
    </div>
  </div>
  <div class="work-grid" data-portfolio-track tabindex="0" role="group" aria-label="Projects">
    {% for item in site.data.projects %}
    <article class="portfolio-card" id="{{ item.id }}">
      <a class="project" href="{{ item.website | default: item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title | escape }} {% if item.website %}project website{% else %}on GitHub{% endif %}">
        <div class="cover">
          <img src="{{ '/assets/portfolio/generated/' | append: item.id | append: '-pixel.webp' | relative_url }}" width="960" height="540" alt="" decoding="async">
        </div>
        <h3>{{ item.title | escape }} {% include icon.html name="up" %}</h3>
      </a>
      <p>{{ item.description | escape }}</p>
      <div class="resources">
        {% if item.paper %}<a href="{{ item.paper }}" target="_blank" rel="noopener noreferrer">{{ item.link_label }} {% include icon.html name="up" %}</a>{% endif %}
        <a href="{{ item.repo }}" target="_blank" rel="noopener noreferrer" aria-label="{{ item.title | escape }} code">Code {% include icon.html name="up" %}</a>
      </div>
    </article>
    {% endfor %}
  </div>
  <div class="controls">
    <span aria-live="polite" aria-atomic="true"><span data-portfolio-current>01</span> / {{ site.data.projects | size | prepend: '0' }}</span>
    <div class="progress"><i data-portfolio-progress></i></div>
    <button type="button" data-portfolio-prev aria-label="Previous project">{% include icon.html name="arrow" %}</button>
    <button type="button" data-portfolio-next aria-label="Next project">{% include icon.html name="arrow" %}</button>
  </div>
</section>
