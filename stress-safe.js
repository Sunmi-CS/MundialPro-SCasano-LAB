import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 10 }, 
    { duration: '15s', target: 30 }, 
    { duration: '15s', target: 50 }, 
    { duration: '15s', target: 0 }, 
  ],
};

export default function () {
  // host.docker.internal allows the docker container to access the host's localhost port 80
  const res = http.get('http://host.docker.internal/api/stats/global');

  check(res, {
    'status is 200 or 404': (r) => r.status == 200 || r.status == 404,
    'duration < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
