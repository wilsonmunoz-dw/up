const scene = document.getElementById('scene');
const svg = document.getElementById('connections');

function getCenter(el) {
    const er = el.getBoundingClientRect();
    const sr = scene.getBoundingClientRect();
    return {
        x: er.left - sr.left + er.width / 2,
        y: er.top - sr.top + er.height / 2
    };
}

function makeDefs() {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const colors = { love: '#d4507a', friend: '#3a7bd5', history: '#d4507a', fun: '#8b44c0' };
    for (const [id, color] of Object.entries(colors)) {
        const m = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        m.setAttribute('id', 'arr-' + id);
        m.setAttribute('markerWidth', '9'); m.setAttribute('markerHeight', '9');
        m.setAttribute('refX', '7'); m.setAttribute('refY', '3');
        m.setAttribute('orient', 'auto');
        const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', 'M0,0 L0,6 L8,3 z');
        p.setAttribute('fill', color);
        m.appendChild(p); defs.appendChild(m);

        const mb = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        mb.setAttribute('id', 'arr-' + id + '-b');
        mb.setAttribute('markerWidth', '9'); mb.setAttribute('markerHeight', '9');
        mb.setAttribute('refX', '1'); mb.setAttribute('refY', '3');
        mb.setAttribute('orient', 'auto-start-reverse');
        const pb = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        pb.setAttribute('d', 'M0,0 L0,6 L8,3 z');
        pb.setAttribute('fill', color);
        mb.appendChild(pb); defs.appendChild(mb);
    }
    svg.appendChild(defs);
}

function drawLine(p1, p2, type, bidirectional, offsetY) {
    const off = offsetY || 0;
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.sqrt(dx*dx + dy*dy);
    const shrink = 52;
    const x1 = p1.x + dx/len*shrink;
    const y1 = p1.y + dy/len*shrink + off;
    const x2 = p2.x - dx/len*shrink;
    const y2 = p2.y - dy/len*shrink + off;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    line.classList.add('conn-line', 'line-' + type);
    line.setAttribute('marker-end', `url(#arr-${type})`);
    if (bidirectional) line.setAttribute('marker-start', `url(#arr-${type}-b)`);
    svg.appendChild(line);
    return line;
}

function placeLabel(p1, p2, icon, text, cls, offsetX, offsetY) {
    const mx = (p1.x + p2.x) / 2 + (offsetX || 0);
    const my = (p1.y + p2.y) / 2 + (offsetY || 0);
    const div = document.createElement('div');
    div.className = 'rel-label';
    div.style.left = mx + 'px';
    div.style.top = my + 'px';
    if (icon) div.innerHTML = `<span class="rel-icon">${icon}</span>`;
    div.innerHTML += `<span class="rel-text ${cls}">${text}</span>`;
    scene.appendChild(div);
    return div;
}

function buildDiagram() {
    svg.innerHTML = '';
    const labelsToRemove = scene.querySelectorAll('.rel-label');
    labelsToRemove.forEach(l => l.remove());

    makeDefs();

    const r = getCenter(document.getElementById('ross'));
    const ra = getCenter(document.getElementById('rachel'));
    const ph = getCenter(document.getElementById('phoebe'));
    const jo = getCenter(document.getElementById('joey'));
    const mo = getCenter(document.getElementById('monica'));
    const ch = getCenter(document.getElementById('chandler'));

    const lines = [];
    const labels = [];

    lines.push(drawLine(r, ra, 'love', true, -8));
    labels.push(placeLabel(r, ra, '<i class="fa-solid fa-heart"></i>', 'Pareja\nicónica', 'rel-pink', 0, -30));

    lines.push(drawLine(ra, ph, 'friend', true, -8));
    labels.push(placeLabel(ra, ph, null, 'Mejores\namigas', 'rel-blue', 0, -28));

    lines.push(drawLine(ph, mo, 'friend', true, 0));
    labels.push(placeLabel(ph, mo, null, 'Mejores\namigas', 'rel-blue', 18, 0));

    lines.push(drawLine(ra, jo, 'history', false, 0));
    labels.push(placeLabel(ra, jo, '<i class="fa-solid fa-heart"></i>', 'Historia\ncomplicada', 'rel-pink', -44, 0));
    lines.push(drawLine(jo, mo, 'friend', true, 8));
    labels.push(placeLabel(jo, mo, null, 'Mejores\namigos', 'rel-blue', 0, 26));

    lines.push(drawLine(mo, ch, 'love', true, 8));
    labels.push(placeLabel(mo, ch, '<i class="fa-solid fa-heart"></i>', 'Pareja\nicónica', 'rel-pink', 0, 28));

    lines.push(drawLine(ch, ph, 'fun', false, 0));
    labels.push(placeLabel(ch, ph, null, 'Compañeros\nde locuras', 'rel-purple', 40, 0));

    setTimeout(() => {
        lines.forEach(l => l.classList.add('visible'));
        labels.forEach(l => l.classList.add('visible'));
    }, 400);
}

// Animate characters in
const characters = document.querySelectorAll('.character');
characters.forEach(ch => {
    const delay = parseInt(ch.dataset.delay || 0);
    setTimeout(() => ch.classList.add('visible'), delay + 100);
});

// Build diagram after layout settles
setTimeout(buildDiagram, 800);
window.addEventListener('resize', () => {
    const labelsToRemove = scene.querySelectorAll('.rel-label');
    labelsToRemove.forEach(l => l.remove());
    buildDiagram();
});