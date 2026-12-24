export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const projects = [
  { title: 'Courtyard House', category: 'residential', label: 'Residential', location: 'New Cairo, Egypt', year: '2025', area: '420 m²', status: 'Completed',
    desc: 'A family home organised around a shaded courtyard. Thick lime-plastered walls, deep window reveals and a single olive tree keep the house cool and calm through the hottest months.',
    img: img('project-courtyard-house.jpg'), alt: 'Modern house with warm timber cladding and large windows beneath a mature tree at dusk' },
  { title: 'Palm Library Pavilion', category: 'cultural', label: 'Cultural', location: 'Alexandria, Egypt', year: '2024', area: '1,150 m²', status: 'Completed',
    desc: 'A public reading pavilion under a broad, low dome. Filtered daylight falls across long oak tables, while perforated screens borrow patterns from the city\u2019s mashrabiya tradition.',
    img: img('project-palm-library.jpg'), alt: 'Floor-to-ceiling wooden library shelves filled with books' },
  { title: 'Northlight Offices', category: 'workplace', label: 'Workplace', location: 'Lisbon, Portugal', year: '2025', area: '3,400 m²', status: 'Completed',
    desc: 'A former warehouse reworked into a calm workplace: a regular grid of work bays, planted terraces on every floor, and meeting rooms that borrow light from the central atrium.',
    img: img('project-northlight-offices.jpg'), alt: 'Bright workplace lounge with armchairs, a sofa and tall windows' },
  { title: 'Stone Steps Retreat', category: 'residential', label: 'Residential', location: 'Fayoum, Egypt', year: '2023', area: '260 m²', status: 'Completed',
    desc: 'Terraced stone volumes step down toward the lake, each roof a garden for the room below. Local basalt and reclaimed timber keep the retreat rooted in its landscape.',
    img: img('project-stone-steps-retreat.jpg'), alt: 'White terraced villa with timber soffits stepping down to a long pool' },
  { title: 'Screen House Gallery', category: 'cultural', label: 'Cultural', location: 'Marrakech, Morocco', year: '2026', area: '890 m²', status: 'On site',
    desc: 'A gallery wrapped in a rhythmic screen of terracotta fins. The screen shades the interior, frames views of the Atlas foothills, and glows softly at dusk.',
    img: img('project-screen-gallery.jpg'), alt: 'Curved perforated screen facade against a clear blue sky' },
  { title: 'Apartment of Arches', category: 'interior', label: 'Interiors', location: 'Zamalek, Cairo', year: '2024', area: '180 m²', status: 'Completed',
    desc: 'An interior renovation that carves a sequence of arched thresholds through a 1960s apartment, replacing corridors with enfilade rooms in lime plaster and walnut.',
    img: img('project-apartment-arches.jpg'), alt: 'Warm apartment living room with lime-plastered walls and walnut furniture' },
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'cultural', label: 'Cultural' },
  { id: 'workplace', label: 'Workplace' },
  { id: 'interior', label: 'Interiors' },
];

export const team = [
  { name: 'Layla Haddad', role: 'Founder, Principal Architect', img: img('team-layla.jpg') },
  { name: 'Omar Mansour', role: 'Design Director', img: img('team-omar.jpg') },
  { name: 'Sofia Ribeiro', role: 'Head of Interiors', img: img('team-sofia.jpg') },
];

export const stages = [
  { id: 'discover', tab: '01 Discover', title: 'Discover — feasibility & brief',
    body: 'Site visits, planning research, budget framing and a written brief we agree together. You receive a feasibility report with massing options, risks and a realistic cost range before committing further.',
    points: ['Site & climate analysis', 'Planning / permits strategy', 'Budget & programme'] },
  { id: 'design', tab: '02 Design', title: 'Design — concept to planning',
    body: 'Hand sketches become models, then drawings. We test daylight, ventilation and materials with physical samples so decisions feel tangible, not abstract.',
    points: ['Concept & schematic design', 'Interior architecture', 'Landscape & courtyard design'] },
  { id: 'detail', tab: '03 Detail', title: 'Detail — drawings & specification',
    body: 'Every junction is drawn at large scale. We coordinate structure, services and joinery, and specify natural, repairable materials with local craftspeople.',
    points: ['Construction documentation', 'Bespoke furniture & joinery', 'Lighting design'] },
  { id: 'deliver', tab: '04 Deliver', title: 'Deliver — on site to handover',
    body: 'We stay involved through construction: weekly site presence, sample approvals, and a careful snagging process so the finished building matches the drawings — and the feeling.',
    points: ['Site supervision', 'Contractor coordination', 'Handover & aftercare'] },
];

export const journal = [
  { meta: 'Materials · 6 min read', title: 'Why we still build with lime plaster',
    body: 'Breathable, repairable and quietly beautiful — a case for the oldest finish in the book.',
    img: img('journal-lime-plaster.jpg'), alt: 'Pale lime-plastered living room with soft daylight' },
  { meta: 'Process · 4 min read', title: 'The courtyard, reconsidered',
    body: 'How a shaded outdoor room cools a house, gathers a family, and changes with the seasons.',
    img: img('journal-courtyard.jpg'), alt: 'Living room opening through full-height glass to a shaded outdoor terrace' },
  { meta: 'Studio · 3 min read', title: 'Drawing by hand, first',
    body: 'Every project at the atelier begins on paper. Here is why we protect that slow first week.',
    img: img('journal-drawing.jpg'), alt: 'Architect drawing a floor plan by hand on paper' },
];
