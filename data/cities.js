const cities = [
  { slug: "delhi", name: "Delhi" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "gurgaon", name: "Gurgaon" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "noida", name: "Noida" },
  { slug: "vellore", name: "Vellore" },
  { slug: "kolkata", name: "Kolkata" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "ghaziabad", name: "Ghaziabad" },
  { slug: "chennai", name: "Chennai" },
  { slug: "pune", name: "Pune" },
  { slug: "guwahati", name: "Guwahati" },
  { slug: "bhubaneswar", name: "Bhubaneswar" },
  { slug: "coimbatore", name: "Coimbatore" },
  { slug: "nagpur", name: "Nagpur" },
  { slug: "visakhapatnam", name: "Visakhapatnam" },
  { slug: "lucknow", name: "Lucknow" },
  { slug: "jaipur", name: "Jaipur" },
];

export default cities;

export function getCityBySlug(slug) {
  return cities.find((c) => c.slug === slug);
}
