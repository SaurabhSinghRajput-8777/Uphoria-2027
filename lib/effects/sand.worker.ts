import { figures, settle } from './figures';

/* Works out where the grains of one card lie, away from the page, and sends each figure when it is done. */
addEventListener('message', (e: MessageEvent<{ day: number; date: ImageData }>) => {
  figures[e.data.day].forEach((figure, i) => postMessage(settle(figure, i ? undefined : e.data.date)));
});
