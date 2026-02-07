/**
 * Mock data for environmental projects.
 * Replace with database/API in production.
 */
const projects = [
  {
    id: '1',
    title: 'Urban Green Corridors',
    tagline: 'Connecting parks and green spaces across the city',
    description: 'A city-wide initiative to plant native trees and create walking corridors between existing parks, improving air quality and biodiversity.',
    category: 'Urban greening',
    status: 'Active',
    location: 'City-wide',
    year: 2024,
  },
  {
    id: '2',
    title: 'Community Composting Hubs',
    tagline: 'Turn food waste into soil, together',
    description: 'Neighborhood drop-off points for organic waste, processed into compost and redistributed to local gardens and schools.',
    category: 'Waste reduction',
    status: 'Active',
    location: '12 districts',
    year: 2023,
  },
  {
    id: '3',
    title: 'River Cleanup & Monitoring',
    tagline: 'Restoring and protecting local waterways',
    description: 'Monthly volunteer cleanups and water quality monitoring along the main river and tributaries, with open data dashboards.',
    category: 'Water & rivers',
    status: 'Ongoing',
    location: 'Regional',
    year: 2022,
  },
  {
    id: '4',
    title: 'Solar for Schools',
    tagline: 'Clean energy and education in one',
    description: 'Funding and installation of solar panels on school rooftops, with curriculum modules on renewable energy for students.',
    category: 'Renewable energy',
    status: 'Active',
    location: '15 schools',
    year: 2024,
  },
  {
    id: '5',
    title: 'Native Meadow Restoration',
    tagline: 'Bringing back wildflowers and pollinators',
    description: 'Converting unused grassland to native wildflower meadows to support pollinators and increase local biodiversity.',
    category: 'Biodiversity',
    status: 'Pilot',
    location: '3 sites',
    year: 2025,
  },
  {
    id: '6',
    title: 'Zero-Waste Markets',
    tagline: 'Shop without packaging',
    description: 'Pop-up and permanent markets where vendors sell loose produce and bulk goods; customers bring their own containers.',
    category: 'Waste reduction',
    status: 'Active',
    location: 'Downtown + suburbs',
    year: 2023,
  },
];

module.exports = { projects };
