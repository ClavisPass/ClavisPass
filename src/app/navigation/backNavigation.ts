/**
 * Android's system back (button or gesture) is dispatched at the root, so the
 * tab navigator would switch back to the previous tab before an inner stack got
 * the chance to pop. These helpers find the deepest stack that can still go back,
 * so back first walks the stack and only then the tabs.
 */
type RouteLike = {
  key: string;
  name: string;
  params?: unknown;
  state?: StateLike;
};

type StateLike = {
  key: string;
  type?: string;
  index?: number;
  routes: RouteLike[];
};

export type StackBackTarget = {
  /** Key of the stack navigator that should handle the back action. */
  stackKey: string;
  /** Tab to return to afterwards (screens opened from another tab). */
  returnTo?: string;
};

export function findStackBackTarget(
  rootState: StateLike | undefined,
): StackBackTarget | null {
  let deepest: StackBackTarget | null = null;
  let current: StateLike | undefined = rootState;

  while (current && current.routes.length > 0) {
    const index = current.index ?? current.routes.length - 1;
    const route: RouteLike | undefined = current.routes[index];
    if (!route) break;

    if (current.type === "stack" && index > 0) {
      const params = route.params as { returnTo?: unknown } | undefined;
      deepest = {
        stackKey: current.key,
        returnTo:
          typeof params?.returnTo === "string" ? params.returnTo : undefined,
      };
    }
    current = route.state;
  }

  return deepest;
}
