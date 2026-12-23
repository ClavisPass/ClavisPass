export type ProfileMenuAnchor = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Handler = (anchor?: ProfileMenuAnchor | null) => void;

const handlers = new Set<Handler>();

/** Asks the app shell to open the account menu (avatar tab). */
export function emitOpenProfileMenu(anchor?: ProfileMenuAnchor | null) {
  handlers.forEach((handler) => handler(anchor));
}

export function subscribeOpenProfileMenu(handler: Handler) {
  handlers.add(handler);
}

export function unsubscribeOpenProfileMenu(handler: Handler) {
  handlers.delete(handler);
}
