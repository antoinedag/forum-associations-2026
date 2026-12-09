import { createForumApp } from './forum.js';
import { files } from './embedded-assets.js';

export default {
  async fetch(request, env) {
    const app = createForumApp({
      readAsset(pathname) {
        if (!Object.hasOwn(files, pathname)) return null;
        const [type, base64] = files[pathname];
        return { type, content: Uint8Array.from(atob(base64), (character) => character.charCodeAt(0)) };
      },
      async saveMessage({ reference, receivedAt, name, email, topic, message }) {
        const result = await env.FORUM_DB.prepare(
          'INSERT INTO contact_messages (reference, received_at, name, email, topic, message) VALUES (?, ?, ?, ?, ?, ?)',
        ).bind(reference, receivedAt, name, email, topic, message).run();
        if (!result.success) throw new Error('D1 did not save the message.');
      },
    });
    return app(request);
  },
};
