N.load().then(function (site) {
  const grid = document.getElementById('projects');
  const filters = document.querySelectorAll('.filters button');
  const esc = N.esc;

  grid.innerHTML = site.projects.map(function (project, index) {
    const client = site.companies.find(c => c.id === project.id);
    const name = client ? client.name : site.product;
    const url = client ? site[client.url] || client.url : project.url;
    const label = client ? 'Visit client site' : 'Explore ' + name;
    const mediaClass = project.id === 'kukoo' ? 'shop-shot' : '';
    return `<article id="${esc(project.id)}" class="study">
      <div class="art">
        <div class="${mediaClass}">
          <img src="assets/work/${esc(project.image)}" alt="${esc(project.alt)}" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>
        </div>
      </div>
      <div class="details">
        <div class="label"><b>${String(index + 1).padStart(2, '0')}</b> / ${client ? esc(client.country) : 'Our product'}</div>
        <h2>${esc(name)}</h2>
        <ul>${project.tags.map(tag => '<li>' + esc(tag) + '</li>').join('')}</ul>
        <p>${esc(project.note || client.note)}</p>
        <a href="${esc(url)}">${esc(label)}<span class="visually-hidden"> ${esc(name)}</span></a>
      </div>
    </article>`;
  }).join('');

  function show(button) {
    filters.forEach(item => item.setAttribute('aria-pressed', item === button));
    const category = button.textContent;
    let count = 0;
    site.projects.forEach(function (project, i) {
      const visible = category === 'All' || project.filters.includes(category);
      grid.children[i].hidden = !visible;
      if (visible) count++;
    });
    document.querySelector('.filters [role=status]').textContent = count + (count === 1 ? ' project' : ' projects');
  }
  filters.forEach(button => button.addEventListener('click', () => show(button)));
  show(filters[0]);
  document.getElementById('capabilities').innerHTML = site.services.map(function ([name, description]) {
    return '<li><strong>' + esc(name) + '</strong> ' + esc(description) + '</li>';
  }).join('');
  const target = document.getElementById(location.hash.slice(1));
  if (target && grid.contains(target)) target.scrollIntoView();
});
