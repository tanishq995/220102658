import geoip from 'geoip-lite';

export function getCountry(ip) {
  const geo = geoip.lookup(ip);
  return geo ? geo.country : 'Unknown';
}
