import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 100 }, 
    { duration: '30s', target: 500 }, 
    { duration: '30s', target: 1000 }, 
    { duration: '30s', target: 0 }, 
  ],
};

export default function () {
  const res = http.get('http://localhost/api/stats/global');

  check(res, {
    'status is 200 or 404': (r) => r.status == 200 || r.status == 404,
    'duration < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
