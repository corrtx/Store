"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction
} from "react";

export type PrivacySettings = {
  favoritesPublic: boolean;
  purchasesPublic: boolean;
  followersPublic: boolean;
};

export type StoreUser = {
  id: string;
  name: string;
  email: string;
  location: string;
  createdAt: string;
  privacy: PrivacySettings;
};

type StoredAccount = StoreUser & {
  password: string;
};

type AuthPayload = {
  email: string;
  password: string;
};

type RegisterPayload = AuthPayload & {
  name: string;
};

type UpdateProfilePayload = {
  name: string;
  email: string;
  location: string;
  password?: string;
};

type UpdatePrivacyPayload = PrivacySettings;

type ActionResult = {
  ok: boolean;
  error?: string;
};

type StoreContextType = {
  user: StoreUser | null;
  favorites: string[];
  savedSearches: string[];
  cart: string[];
  followedSellers: string[];
  isCartOpen: boolean;
  isHydrated: boolean;
  isAuthenticated: boolean;
  toggleFavorite: (id: string) => void;
  toggleCart: (id: string) => void;
  toggleSavedSearch: (query: string) => void;
  toggleFollowSeller: (sellerId: string) => void;
  setCartOpen: (value: boolean) => void;
  login: (payload: AuthPayload) => ActionResult;
  register: (payload: RegisterPayload) => ActionResult;
  logout: () => void;
  updateProfile: (payload: UpdateProfilePayload) => ActionResult;
  updatePrivacy: (payload: UpdatePrivacyPayload) => ActionResult;
};

const StoreContext = createContext<StoreContextType | null>(null);

const ACCOUNTS_KEY = "archivum-accounts";
const SESSION_KEY = "archivum-session";
const FAVORITES_KEY = "archivum-favorites-v2";
const CART_KEY = "archivum-cart-v2";
const SEARCHES_KEY = "archivum-searches-v1";
const FOLLOWING_KEY = "archivum-following-v1";
const GUEST_SCOPE = "guest";

const defaultPrivacySettings: PrivacySettings = {
  favoritesPublic: false,
  purchasesPublic: false,
  followersPublic: false
};

const CONTINENTS = [
  "Africa",
  "Antarctica",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America"
] as const;

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function normalizeLocation(location?: string) {
  const value = location?.trim();

  if (!value) {
    return "Europe";
  }

  if ((CONTINENTS as readonly string[]).includes(value)) {
    return value;
  }

  const normalized = value.toLowerCase();

  if (["paris", "berlin", "antwerp", "london", "kyiv", "kiev", "milan", "rome", "madrid", "lisbon"].includes(normalized)) {
    return "Europe";
  }

  if (["tokyo", "seoul", "beijing", "shanghai", "bangkok", "singapore", "osaka"].includes(normalized)) {
    return "Asia";
  }

  if (["new york", "los angeles", "toronto", "vancouver", "mexico city"].includes(normalized)) {
    return "North America";
  }

  if (["sydney", "melbourne", "auckland"].includes(normalized)) {
    return "Oceania";
  }

  if (["sao paulo", "rio de janeiro", "buenos aires", "bogota", "lima"].includes(normalized)) {
    return "South America";
  }

  if (["cairo", "lagos", "nairobi", "cape town", "johannesburg"].includes(normalized)) {
    return "Africa";
  }

  return "Europe";
}

function normalizeAccount(account: Partial<StoredAccount> & { id: string; email: string; name: string; createdAt?: string; password: string }): StoredAccount {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    password: account.password,
    location: normalizeLocation(account.location),
    createdAt: account.createdAt ?? new Date().toISOString(),
    privacy: {
      ...defaultPrivacySettings,
      ...(account.privacy ?? {})
    }
  };
}

function toUser(account: StoredAccount): StoreUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    location: normalizeLocation(account.location),
    createdAt: account.createdAt,
    privacy: account.privacy
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoreUser | null>(null);
  const [accounts, setAccounts] = useState<StoredAccount[]>([]);
  const [favoriteMap, setFavoriteMap] = useState<Record<string, string[]>>({});
  const [cartMap, setCartMap] = useState<Record<string, string[]>>({});
  const [searchMap, setSearchMap] = useState<Record<string, string[]>>({});
  const [followingMap, setFollowingMap] = useState<Record<string, string[]>>({});
  const [isCartOpen, setCartOpen] = useState(false);
  const [isHydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedAccounts = window.localStorage.getItem(ACCOUNTS_KEY);
    const storedSession = window.localStorage.getItem(SESSION_KEY);
    const storedFavorites = window.localStorage.getItem(FAVORITES_KEY);
    const storedCart = window.localStorage.getItem(CART_KEY);
    const storedSearches = window.localStorage.getItem(SEARCHES_KEY);
    const storedFollowing = window.localStorage.getItem(FOLLOWING_KEY);

    if (storedAccounts) {
      const parsedAccounts = JSON.parse(storedAccounts) as StoredAccount[];
      setAccounts(parsedAccounts.map((account) => normalizeAccount(account)));
    }

    if (storedSession) {
      const parsedSession = JSON.parse(storedSession) as StoreUser;
      setUser({
        ...parsedSession,
        location: normalizeLocation(parsedSession.location),
        createdAt: parsedSession.createdAt ?? new Date().toISOString(),
        privacy: {
          ...defaultPrivacySettings,
          ...(parsedSession.privacy ?? {})
        }
      });
    }

    if (storedFavorites) {
      setFavoriteMap(JSON.parse(storedFavorites));
    }

    if (storedCart) {
      setCartMap(JSON.parse(storedCart));
    }

    if (storedSearches) {
      setSearchMap(JSON.parse(storedSearches));
    }

    if (storedFollowing) {
      setFollowingMap(JSON.parse(storedFollowing));
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }, [accounts, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;

    if (user) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      return;
    }

    window.localStorage.removeItem(SESSION_KEY);
  }, [isHydrated, user]);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteMap));
  }, [favoriteMap, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(cartMap));
  }, [cartMap, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(SEARCHES_KEY, JSON.stringify(searchMap));
  }, [searchMap, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(FOLLOWING_KEY, JSON.stringify(followingMap));
  }, [followingMap, isHydrated]);

  const scopeId = user?.id ?? GUEST_SCOPE;
  const favorites = favoriteMap[scopeId] ?? [];
  const cart = cartMap[scopeId] ?? [];
  const savedSearches = searchMap[scopeId] ?? [];
  const followedSellers = followingMap[scopeId] ?? [];

  const updateScopedList = (setter: Dispatch<SetStateAction<Record<string, string[]>>>, id: string) => {
    setter((current) => {
      const scopedItems = current[scopeId] ?? [];
      const nextItems = scopedItems.includes(id)
        ? scopedItems.filter((item) => item !== id)
        : [...scopedItems, id];

      return {
        ...current,
        [scopeId]: nextItems
      };
    });
  };

  const toggleFavorite = (id: string) => {
    updateScopedList(setFavoriteMap, id);
  };

  const toggleCart = (id: string) => {
    setCartMap((current) => {
      const scopedItems = current[scopeId] ?? [];
      const exists = scopedItems.includes(id);
      const nextItems = exists ? scopedItems.filter((item) => item !== id) : [...scopedItems, id];

      if (!exists) {
        setCartOpen(true);
      }

      return {
        ...current,
        [scopeId]: nextItems
      };
    });
  };

  const toggleSavedSearch = (query: string) => {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) {
      return;
    }

    setSearchMap((current) => {
      const scopedItems = current[scopeId] ?? [];
      const exists = scopedItems.includes(normalizedQuery);
      return {
        ...current,
        [scopeId]: exists
          ? scopedItems.filter((item) => item !== normalizedQuery)
          : [normalizedQuery, ...scopedItems]
      };
    });
  };

  const toggleFollowSeller = (sellerId: string) => {
    updateScopedList(setFollowingMap, sellerId);
  };

  const register = ({ name, email, password }: RegisterPayload): ActionResult => {
    const normalizedName = name.trim();
    const normalizedEmail = normalizeEmail(email);
    const normalizedPassword = password.trim();

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      return { ok: false, error: "Fill in name, email, and password." };
    }

    if (accounts.some((account) => normalizeEmail(account.email) === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const nextAccount = normalizeAccount({
      id: `account-${Date.now()}`,
      name: normalizedName,
      email: normalizedEmail,
      password: normalizedPassword,
      location: "Europe",
      createdAt: new Date().toISOString(),
      privacy: defaultPrivacySettings
    });

    setAccounts((current) => [...current, nextAccount]);
    setUser(toUser(nextAccount));

    return { ok: true };
  };

  const login = ({ email, password }: AuthPayload): ActionResult => {
    const normalizedEmail = normalizeEmail(email);
    const normalizedPassword = password.trim();
    const match = accounts.find(
      (account) =>
        normalizeEmail(account.email) === normalizedEmail && account.password === normalizedPassword
    );

    if (!match) {
      return { ok: false, error: "Email or password is incorrect." };
    }

    setUser(toUser(match));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    setCartOpen(false);
  };

  const updateProfile = ({ name, email, location, password }: UpdateProfilePayload): ActionResult => {
    if (!user) {
      return { ok: false, error: "Sign in to edit your profile." };
    }

    const normalizedName = name.trim();
    const normalizedEmail = normalizeEmail(email);
    const normalizedLocation = normalizeLocation(location);
    const normalizedPassword = password?.trim();

    if (!normalizedName || !normalizedEmail || !normalizedLocation) {
      return { ok: false, error: "Name, location, and email are required." };
    }

    const emailTaken = accounts.some(
      (account) => account.id !== user.id && normalizeEmail(account.email) === normalizedEmail
    );

    if (emailTaken) {
      return { ok: false, error: "That email is already in use." };
    }

    let updatedUser: StoreUser | null = null;

    setAccounts((current) =>
      current.map((account) => {
        if (account.id !== user.id) {
          return account;
        }

        const nextAccount: StoredAccount = {
          ...account,
          name: normalizedName,
          email: normalizedEmail,
          location: normalizedLocation,
          password: normalizedPassword || account.password
        };

        updatedUser = toUser(nextAccount);
        return nextAccount;
      })
    );

    if (updatedUser) {
      setUser(updatedUser);
    }

    return { ok: true };
  };

  const updatePrivacy = (payload: UpdatePrivacyPayload): ActionResult => {
    if (!user) {
      return { ok: false, error: "Sign in to edit privacy settings." };
    }

    let updatedUser: StoreUser | null = null;

    setAccounts((current) =>
      current.map((account) => {
        if (account.id !== user.id) {
          return account;
        }

        const nextAccount: StoredAccount = {
          ...account,
          privacy: { ...payload }
        };

        updatedUser = toUser(nextAccount);
        return nextAccount;
      })
    );

    if (updatedUser) {
      setUser(updatedUser);
    }

    return { ok: true };
  };

  const value = {
    user,
    favorites,
    savedSearches,
    cart,
    followedSellers,
    isCartOpen,
    isHydrated,
    isAuthenticated: Boolean(user),
    toggleFavorite,
    toggleCart,
    toggleSavedSearch,
    toggleFollowSeller,
    setCartOpen,
    login,
    register,
    logout,
    updateProfile,
    updatePrivacy
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }

  return context;
};
