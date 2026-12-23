/**
 * Screens such as Edit and CardDetails live in the Home stack. When they are opened
 * from another tab, the origin tab is passed along so "back" returns there instead
 * of ending up on Home.
 */
export type ReturnTab = "WalletStack" | "SecurityStack";

type ParentNavigator = { navigate: (name: never) => void };
type NavigationWithParent = {
  getParent: () => unknown;
};

/** Call right after `navigation.goBack()`. */
export function returnToOriginTab(
  navigation: NavigationWithParent,
  returnTo?: ReturnTab,
) {
  if (!returnTo) return;
  (navigation.getParent() as ParentNavigator | undefined)?.navigate(
    returnTo as never,
  );
}
