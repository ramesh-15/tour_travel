import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import delhiIndiaGate from "./assets/delhi-india-gate.png";
import diwaliFestivalHero from "./assets/diwali-festival-hero.png";
import roadTripCar from "./assets/road-trip-car.png";
import rajasthanCamelTour from "./assets/rajasthan-desert-camel-tour.png";
import footerCitySkyline from "./assets/footer-city-skyline.png";
import founderPortrait from "./assets/founder-portrait.png";
import mumbaiBlogHero from "./assets/mumbai-blog-hero.png";
import UserPortal from "./UserPortal";
import { AdminTeamPortal, StaffPortal } from "./StaffPortal";
import UnifiedLogin from "./UnifiedLogin";
import { LegalPolicyModal, PaymentTermsAcceptance } from "./PaymentTerms";
import { CurrencyButton, CurrencyPaymentNote, CurrencyProvider, Money, TourPrice } from "./CurrencyPreferences";
import { PaymentQuoteStatus, paymentOrderDetails, usePaymentQuote } from "./PaymentQuote.jsx";
import { formatPaymentAmount } from "./currency";
import "./App.css";

const images = {
  gateway:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC-yhTTTbmF0KufK5ozjDj4PNlvBoQAu7iNtm4bpSGB_zXNA4g1yQ51n4DpBDI6njI6WOL7GwgnudU8CqyFFx_iDWP47QesT6aj_X8DE8Ui6lFPGFMuc1b3cVI_-NCLVsJD5Op8m01UydADUuHg7yK6Lpf2i3eZ1M-M3IrBXiixTid4MhE58PYaVqh_NrORQJ7UvYYOngCrX7G3bYA3yJPYjpRHUI5xkmlrvhgbJY9NIFowjmv1l7tvSIuBNLbhTtnNY9G3SLYOFeY",
  city: "https://lh3.googleusercontent.com/aida-public/AB6AXuBspkPMgCN5jsVWpGox3fRwy3yYDWRFI73UA-qvgp6koUZnfJVzMJyw_6Hj86v9TShHaAEtP7VJeJUl9wJJtmRPDKK9Y8jd4aPGvF-hGpCzIUVzRgpJHMsRp17EQXw5BmJoSTd86LyoCcZSA8ujybsOrbclkem65KVjzGuNqLEOY8IWU-hG9P9O-lIODvP1nF2BaG5Q9k_XQsOed_zbg3K157XsNZFniD_x951eROY-uIhJagrUkrKGBf9w175TXfAv-07UTeEfOwI",
  market:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDNIEcBKu8CEgpI3k2fF9Va76UeKL0Gkm4J9sjhDsfNDWhMxi6beUClfNE3WmfvrUMhWVqDV59jBMFn7rBTeK7JywQrgyz3ZSkfxcnDqtDvBgMj5sco6zhMW7gT0LaKd7oLL-ThzS45eJSaEHdndTV5ZjngPhm27ToEmytb4bm85Iz2Aqc-dMHKHA2BATtDIm_1yOViGReMG1g2uIk1jf7y5uDUh2zAXia5g1c5pYtsp1mz0Kw-stOd1iaRQjoAZoV-u2e_v4uitYs",
  heritage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDeYew-RKEsoL0xHcWw-Yl9hRR5e7zmXXniIqMAmLhd1deGngA4PsZJKurpSXapcyQKFqv_BBy3h_LsK2hB3Xva1B9Th3VvlE-r8FkdR95b1JhJ-TWCxAX0af-LdiIdqUQGlwP9j9CdRAkwS3j3CxQupgXnfrgUWNRpUqi-Z4M8LXftw3QixaZyW67KZkiOHU_XE6CTQccoJODSR2JWE2yXTVG3AKa7adWOEhVSOcQOdFYxXMjO0Nsl8wsiL8UHTps8deP0hW6i9l4",
  bicycle:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDo_ABCi6Ne30XhC2OrEpEHacwtpRY2Hvbf4mp7Hn8X4Nc0lCc7mkB3I0jiK3QmmV_EIfanNzd3cUDQgsOQqbOUnKwjOktGmjhIgNk7nixMgZfT0sN4SM3EDaFkZQhnwoDIgDGRH4iT4qeYXVwdDX7WlbqIgPb_o-QL1xBB5gKGUWGVVTZGNeHpvsOZLDgJV7P8vL-H3TO72IXY2O0O8A5DLrzop3tFsXZiF2bcKtjewVPKyIH4xOgglIZqLNAPoy3YrXgYGBjWOE",
  dharavi:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDKAa0AXXbC30oPrGCc3rEEGKm0sJSMUHg-jmxt5xThEEhcC6RXO6qZ2TtKTfsMAecpqJusBhzK0GWsg9g4WAD5TW2t51WRtbm5Qwm6qvgSZz-wfZmjUcd9ScG9qZDzin99thuXNrfSsndDBOJZrVWkWRKzvwW_YNZL9NJRAtbWsyr5HrplYJTdYJ496AGQTasAG5s1XJIGHiydx3AwEdU6Sd_UU6Bi9XkYbFZBcNWDtP_bpYr-kCXst4zExRCQERY62rRPPqVoOlk",
  pottery:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCjtPZMOZUsCg8SEYnzpCmRg74EXBsaqdQASHv9vfmXpfZhO32Sx7kEiGN3b7HvTT5g_U-LigK8ESuVeTN5ZbSaUOyuAKnKlMBRvAC3afEtQxu682lZ7vBJW4O_12c5tnb5KHjzYgXJVpifnlxoF88dGhcHcwFtCwK6nhEOs9PCJdaqmqYdliMIR07IFAJ9k34S4jYottOZlYqnluv1xLjOsw6MvcRmkgss7j2c05gsW7ey5GfJ--3cGexdawNVOYP7u96-VRh5iXE",
  mumbai:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBHu7SLyVWPjAXmffTqNx_h_ezBkUrG38RxSs0CpIBQszOI-VenY0kTf5TIU_-bbkDgeX0sqm8a_GxZFGqmN4hYCJlTLfTGVYZeinuQOLeu4Eu6cm5HKcC5_fo6W18yJy7fX1ccwNWvuXVskrqjlF0lt8rYEPPEh-P6nuVRP1K8maiMgPQsab-Lwuwtn8khW1gkiY3xFKCTqbE6wSh3d-2uLPPLn_tq-QzBsY0VdAMh7X56N0du7mazjPRhKhyzCMfYQ4jJPfN8n7s",
  raj: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgSdhMQ05ee1HfAGqwZjXDlL50w9fbZZo3PThmQGqg_XV1iGf1upc02TWeaFj3r5CVINxZ2vuj-mPpG0-IRow-vuuwwpr44jCeS1pSMBxHu519ecICpjTltsE6ihMliyhZjlNKRR896349I96jyPuBlM9ITwFtNdYSZAxCmRXMBQD1DuECmUie2K4CvkJSFzXzRO_sCBMXk6i8LR5vTHfGV09agMLynoUwBGeUAP-gAJWSy4Vj8TZrcyX84fP7tUcfldOOPPljWrA",
  delhi: delhiIndiaGate,
  rajasthanCamelTour,
  food: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNIEcBKu8CEgpI3k2fF9Va76UeKL0Gkm4J9sjhDsfNDWhMxi6beUClfNE3WmfvrUMhWVqDV59jBMFn7rBTeK7JywQrgyz3ZSkfxcnDqtDvBgMj5sco6zhMW7gT0LaKd7oLL-ThzS45eJSaEHdndTV5ZjngPhm27ToEmytb4bm85Iz2Aqc-dMHKHA2BATtDIm_1yOViGReMG1g2uIk1jf7y5uDUh2zAXia5g1c5pYtsp1mz0Kw-stOd1iaRQjoAZoV-u2e_v4uitYs",
};

const fallbackTours = [];
/*
  { title: 'Mumbai City Tours', text: "A comprehensive journey through Mumbai's most iconic landmarks, from the majestic Gateway of India to the vibrant Marine Drive. Perfect for first-time visitors seeking the soul of the city.", image: images.city, tag: 'TOP RATED', city: 'Mumbai', mode: 'Shared', category: 'City', duration: '4 hours', price: '₹2,500', highlights: ['Gateway of India', 'Marine Drive', 'Local stories'], featured: true },
  { title: 'Market Tours', text: 'Navigate the chaotic beauty of Crawford Market and Chor Bazaar. Discover exotic spices, textiles, and antique treasures hidden in plain sight.', image: images.market, city: 'Mumbai', mode: 'Shared', category: 'Market', duration: '3 hours', price: '₹1,800', highlights: ['Crawford Market', 'Chor Bazaar', 'Spice tasting'] },
  { title: 'Heritage Walking Tours', text: "A journey back in time through the Victorian Gothic and Indo-Saracenic architecture of South Mumbai's historic district.", image: images.heritage, city: 'Mumbai', mode: 'Shared', category: 'Walking', duration: '2.5 hours', price: '₹1,500', highlights: ['Historic district', 'Architecture', 'Local guide'] },
  { title: 'Bicycle Tours', text: "Experience the city's awakening. Pedal through quiet lanes and watch the morning bustle of fish markets and newspaper depots.", image: images.bicycle, city: 'Mumbai', mode: 'Shared', category: 'Cycling', duration: '3 hours', price: '₹1,900', highlights: ['Early morning', 'Quiet lanes', 'Bicycle included'] },
  { title: 'Dharavi Slum Tours', text: "A respectful perspective on Asia's largest informal economy. See the incredible resilience and industry that fuels this vibrant community.", image: images.dharavi, city: 'Mumbai', mode: 'Private', category: 'Community', duration: '2 hours', price: '₹1,500', highlights: ['Resident guide', 'Pottery colony', 'Community impact'], dark: true },
]
*/

const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
const businessWhatsAppNumber = "919619952139";
const TRIP_TYPE_OPTIONS = [
  { value: "None", label: "None" },
  { value: "Half day trip", label: "Half Day" },
  { value: "Full Day Trip", label: "Full Day" },
  { value: "Multi-Day Trip", label: "Multi-Day Trip" },
];
const TOUR_VARIANT_OPTIONS = ["Shared", "Private", "Half Day", "Full Day"];
const MULTI_DAY_TRIP_TYPES = ["Multi-Day Trip", "Weekly trip", "Multi-day trip"];

function isMultiDayTour(tour) {
  return MULTI_DAY_TRIP_TYPES.includes(tour?.trip_type);
}

function requiresCustomerAuth(destination) {
  const url = new URL(destination, window.location.origin);
  const protectedIntent =
    url.pathname === "/contact" &&
    ["book", "custom"].includes(url.searchParams.get("intent"));
  const protectedBooking =
    (url.pathname.startsWith("/tours") || url.pathname.startsWith("/trips/")) &&
    url.searchParams.get("booking") === "1";
  return protectedIntent || protectedBooking;
}

function isAdminPath(destination) {
  const pathname = new URL(destination, window.location.origin).pathname;
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isStaffPath(destination) {
  const pathname = new URL(destination, window.location.origin).pathname;
  return pathname === "/staff" || pathname.startsWith("/staff/");
}

function postLoginDestination(role, requestedDestination) {
  const requested = requestedDestination || "";
  if (role === "admin") {
    return isAdminPath(requested) ? requested : "/admin";
  }
  if (role === "operations" || role === "support") {
    return isStaffPath(requested) ? requested : "/staff";
  }
  return (
    (requested === "/account" || requiresCustomerAuth(requested))
      ? requested
      : "/account"
  );
}

function AuthRequiredModal({ destination, onCancel, onContinue }) {
  const intent = new URL(destination, window.location.origin).searchParams.get(
    "intent",
  );
  const action =
    intent === "custom" ? "plan your trip" : "book this tour";
  return (
    <div
      className="auth-required-backdrop"
      role="presentation"
      onMouseDown={onCancel}
    >
      <section
        className="auth-required-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-required-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="auth-required-close"
          onClick={onCancel}
          aria-label="Close"
        >
          ×
        </button>
        <span className="material-symbols-outlined auth-required-icon">
          lock
        </span>
        <Eyebrow>Account required</Eyebrow>
        <h2 id="auth-required-title">Sign in to continue</h2>
        <p>
          Please log in or create an account before you {action}. We’ll bring
          you straight back here afterward.
        </p>
        <div className="auth-required-actions">
          <button className="primary-button" onClick={onContinue}>
            Continue to login →
          </button>
          <button className="text-button" onClick={onCancel}>
            Not now
          </button>
        </div>
      </section>
    </div>
  );
}

function formatTripType(tripType) {
  if (!tripType || tripType === "None") return "";
  const label = tripType === "Festival special" ? "Festive special" : tripType || "";
  return label.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getEditorTripType(tripType) {
  if (TRIP_TYPE_OPTIONS.some((option) => option.value === tripType)) return tripType;
  return {
    "Half-day trip": "Half day trip",
    "Half Day trip": "Half day trip",
    "Half-Day Trip": "Half day trip",
    "One-day trip": "Full Day Trip",
    "Full-Day Trip": "Full Day Trip",
    "Weekly trip": "Multi-Day Trip",
    "Multi-day trip": "Multi-Day Trip",
  }[tripType] || "None";
}

function apiTourToUi(tour) {
  return {
    ...tour,
    price_value: Number(tour.price),
    text: tour.description,
    image: tour.image_url,
    price: new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(tour.price),
  };
}

function appendUniqueGalleryFiles(currentFiles, selectedFiles) {
  const nextFiles = Array.from(selectedFiles || []);
  const existingKeys = new Set(
    currentFiles.map((file) => `${file.name}:${file.size}:${file.lastModified}`),
  );
  return [
    ...currentFiles,
    ...nextFiles.filter((file) => {
      const key = `${file.name}:${file.size}:${file.lastModified}`;
      if (existingKeys.has(key)) return false;
      existingKeys.add(key);
      return true;
    }),
  ];
}

function GalleryImageUploader({ files, onAdd, onRemove, savedCount = 0 }) {
  const inputRef = useRef(null);

  return (
    <div className="admin-gallery-uploader">
      <button
        type="button"
        className="repeat-add"
        onClick={() => inputRef.current?.click()}
      >
        + {files.length ? "Add another gallery image" : "Upload gallery image"}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onAdd(file);
          event.target.value = "";
        }}
      />
      <small>
        {files.length
          ? `${files.length} new gallery image(s) ready to upload. Use the button to add another.`
          : savedCount
            ? `${savedCount} saved image(s). Use the button to add another.`
            : "Upload one image, then use Add another gallery image for the next one."}
      </small>
      {files.length > 0 && (
        <div className="admin-gallery-file-list">
          {files.map((file, index) => (
            <div className="admin-gallery-file" key={`${file.name}-${file.size}-${file.lastModified}`}>
              <span>{file.name}</span>
              <button
                type="button"
                className="repeat-remove"
                onClick={() => onRemove(index)}
                aria-label={`Remove selected image ${file.name}`}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function formatApiError(detail, fallback = "Unable to complete this request.") {
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (!item || typeof item !== "object") return "";
        const location = Array.isArray(item.loc)
          ? item.loc
              .filter((part) => part !== "body")
              .map((part) => String(part).replace(/_/g, " "))
              .join(" → ")
          : "";
        const message = item.msg || item.message || "Invalid value";
        return location ? `${location}: ${message}` : message;
      })
      .filter(Boolean);
    if (messages.length) return messages.slice(0, 3).join(". ");
  }
  if (detail && typeof detail === "object") {
    return detail.message || detail.msg || fallback;
  }
  return fallback;
}

function normalizeTourHighlights(highlights) {
  return (Array.isArray(highlights) ? highlights : [])
    .map((highlight) => {
      if (typeof highlight === "string") {
        return { title: highlight, description: "" };
      }
      return {
        title: highlight?.title || "",
        description: highlight?.description || "",
      };
    })
    .filter((highlight) => highlight.title);
}

function splitTourDescription(description, targetWordCount = 60) {
  const authoredParagraphs = String(description || "")
    .split(/\r?\n+/)
    .map((paragraph) => paragraph.trim().replace(/\s+/g, " "))
    .filter(Boolean);

  return authoredParagraphs.flatMap((paragraph) => {
    const sentences = paragraph.match(/[^.!?]+(?:[.!?]+|$)/g) || [paragraph];
    const paragraphs = [];
    let currentSentences = [];
    let currentWordCount = 0;

    sentences.forEach((sentence) => {
      const normalizedSentence = sentence.trim();
      if (!normalizedSentence) return;
      const wordCount = normalizedSentence.split(/\s+/).length;
      const shouldStartNewParagraph =
        currentSentences.length > 0 &&
        currentWordCount >= targetWordCount * 0.65 &&
        currentWordCount + wordCount > targetWordCount;

      if (shouldStartNewParagraph) {
        paragraphs.push(currentSentences.join(" "));
        currentSentences = [];
        currentWordCount = 0;
      }

      currentSentences.push(normalizedSentence);
      currentWordCount += wordCount;
    });

    if (currentSentences.length) paragraphs.push(currentSentences.join(" "));
    return paragraphs.length ? paragraphs : [paragraph];
  });
}

function getTourHighlightTitle(highlight) {
  return typeof highlight === "string" ? highlight : highlight?.title || "";
}

function getGoogleMapsUrl(mapUrl, location) {
  const directUrl = typeof mapUrl === "string" ? mapUrl.trim() : "";
  if (directUrl) return directUrl;
  const locationQuery = typeof location === "string" ? location.trim() : "";
  return locationQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`
    : "";
}

function getGoogleMapsRouteUrl(startLocation, endLocation, fallbackUrl = "") {
  const start = typeof startLocation === "string" ? startLocation.trim() : "";
  const end = typeof endLocation === "string" ? endLocation.trim() : "";
  if (start && end) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(start)}&destination=${encodeURIComponent(end)}`;
  }
  return fallbackUrl || getGoogleMapsUrl("", start || end);
}

function getGoogleMapsEmbedUrl(startLocation, endLocation) {
  const start = typeof startLocation === "string" ? startLocation.trim() : "";
  const end = typeof endLocation === "string" ? endLocation.trim() : "";
  if (start && end) {
    return `https://maps.google.com/maps?saddr=${encodeURIComponent(start)}&daddr=${encodeURIComponent(end)}&output=embed`;
  }
  const location = start || end;
  return location
    ? `https://maps.google.com/maps?q=${encodeURIComponent(location)}&output=embed`
    : "";
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [query, setQuery] = useState(window.location.search);
  const [tours, setTours] = useState(fallbackTours);
  const [carouselTours, setCarouselTours] = useState([]);
  const [homeReviews, setHomeReviews] = useState([]);
  const [userSession, setUserSession] = useState(() => {
    const token = sessionStorage.getItem("nomad_user_token");
    return token ? { token } : null;
  });
  const [adminSession, setAdminSession] = useState(() => {
    const token = sessionStorage.getItem("nomad_admin_token");
    return token ? { token } : null;
  });
  const [staffSession, setStaffSession] = useState(() => {
    const token = sessionStorage.getItem("nomad_staff_token");
    return token ? { token } : null;
  });
  const [pendingAuthDestination, setPendingAuthDestination] = useState("");
  const go = (to, customerAuthenticated = false) => {
    const requested = new URL(to, window.location.origin);
    if (
      !userSession &&
      !customerAuthenticated &&
      requiresCustomerAuth(requested.href)
    ) {
      const destination = `${requested.pathname}${requested.search}${requested.hash}`;
      sessionStorage.setItem("nomad_after_login", destination);
      setPendingAuthDestination(destination);
      return;
    }
    const next = requested;
    window.history.pushState(
      {},
      "",
      `${next.pathname}${next.search}${next.hash}`,
    );
    setPath(next.pathname);
    setQuery(next.search);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const clearAdminSession = () => {
    sessionStorage.removeItem("nomad_admin_token");
    setAdminSession(null);
  };
  const clearUserSession = () => {
    sessionStorage.removeItem("nomad_user_token");
    setUserSession(null);
  };
  const clearStaffSession = () => {
    sessionStorage.removeItem("nomad_staff_token");
    setStaffSession(null);
  };
  const logoutUser = async () => {
    try {
      if (userSession)
        await fetch(`${apiBaseUrl}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${userSession.token}` },
        });
    } finally {
      clearUserSession();
    }
  };
  const logoutAdmin = async () => {
    try {
      await fetch(`${apiBaseUrl}/api/admin/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${adminSession.token}` },
      });
    } finally {
      // Remove the local token even if it has already expired or was revoked.
      clearAdminSession();
    }
  };
  const logoutStaff = async () => {
    try {
      if (staffSession)
        await fetch(`${apiBaseUrl}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${staffSession.token}` },
        });
    } finally {
      clearStaffSession();
    }
  };
  const authenticateByRole = ({ token, role }) => {
    const requestedDestination = sessionStorage.getItem("nomad_after_login");
    const destination = postLoginDestination(role, requestedDestination);
    sessionStorage.removeItem("nomad_after_login");
    setPendingAuthDestination("");

    // A browser can contain a stale token for another account type. Keep only
    // the one session established by the common role-aware sign-in flow.
    sessionStorage.removeItem("nomad_user_token");
    sessionStorage.removeItem("nomad_admin_token");
    sessionStorage.removeItem("nomad_staff_token");
    setUserSession(null);
    setAdminSession(null);
    setStaffSession(null);

    if (role === "customer") {
      sessionStorage.setItem("nomad_user_token", token);
      setUserSession({ token });
      go(destination, true);
    } else if (role === "admin") {
      sessionStorage.setItem("nomad_admin_token", token);
      setAdminSession({ token });
      go(destination);
    } else {
      sessionStorage.setItem("nomad_staff_token", token);
      setStaffSession({ token });
      go(destination);
    }
  };
  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      setQuery(window.location.search);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    fetch(`${apiBaseUrl}/api/tours?page_size=100`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        setTours(data.items.map(apiTourToUi));
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    fetch(`${apiBaseUrl}/api/home-carousel`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((items) => setCarouselTours(items.map(apiTourToUi)))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (path !== "/") return;
    fetch(`${apiBaseUrl}/api/home-reviews`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((items) => setHomeReviews(items.slice(0, 3)))
      .catch(() => setHomeReviews([]));
  }, [path]);
  const loginPage = (
    <UnifiedLogin
      apiBaseUrl={apiBaseUrl}
      onAuthenticated={authenticateByRole}
    />
  );
  const currentDestination = `${path}${query}`;
  const customerRouteIsProtected = requiresCustomerAuth(currentDestination);
  const requiredRole = isAdminPath(path)
    ? "admin"
    : isStaffPath(path)
      ? "staff"
      : path === "/account" || customerRouteIsProtected
        ? "customer"
        : "";
  const sessionHasRequiredRole =
    (requiredRole === "admin" && Boolean(adminSession)) ||
    (requiredRole === "staff" && Boolean(staffSession)) ||
    (requiredRole === "customer" && Boolean(userSession));
  const requiresLogin = Boolean(requiredRole && !sessionHasRequiredRole);
  useEffect(() => {
    if (!requiresLogin || path === "/login") return;
    sessionStorage.setItem("nomad_after_login", currentDestination);
    setPendingAuthDestination("");
    window.history.replaceState({}, "", "/login");
    setPath("/login");
    setQuery("");
  }, [currentDestination, path, requiresLogin]);
  const showingLogin =
    path === "/login" || requiresLogin;
  const tourSearchTerm = new URLSearchParams(query).get("search") || "";
  const page = showingLogin ? (
    loginPage
  ) : path === "/admin/team" ? (
    adminSession ? (
      <AdminTeamPortal
        apiBaseUrl={apiBaseUrl}
        session={adminSession}
        onLogout={logoutAdmin}
        onBack={() => go("/admin")}
      />
    ) : (
      loginPage
    )
  ) : path === "/admin" ? (
    adminSession ? (
      <AdminDashboardV2
        session={adminSession}
        onCarouselSaved={(selectedTours) => setCarouselTours(selectedTours.map(apiTourToUi))}
        onSessionExpired={clearAdminSession}
        onManageTeam={() => go("/admin/team")}
        onTourSaved={(tour) => {
          const nextTour = apiTourToUi(tour);
          setTours((current) =>
            tour.published
              ? [nextTour, ...current.filter((item) => item.id !== tour.id)]
              : current.filter((item) => item.id !== tour.id),
          );
          setCarouselTours((current) =>
            tour.published
              ? current.map((item) => (item.id === tour.id ? nextTour : item))
              : current.filter((item) => item.id !== tour.id),
          );
        }}
        onTourDeleted={(tourId) => {
          setTours((current) => current.filter((tour) => tour.id !== tourId));
          setCarouselTours((current) => current.filter((tour) => tour.id !== tourId));
        }}
      />
    ) : (
      loginPage
    )
  ) : path === "/staff" ? (
    staffSession ? (
      <StaffPortal
        apiBaseUrl={apiBaseUrl}
        session={staffSession}
        onAuthenticated={(nextSession) => {
          sessionStorage.setItem("nomad_staff_token", nextSession.token);
          setStaffSession(nextSession);
        }}
        onLogout={logoutStaff}
      />
    ) : (
      loginPage
    )
  ) : path === "/account" ? (
    userSession ? (
      <UserPortal
        apiBaseUrl={apiBaseUrl}
        session={userSession}
        onAuthenticated={(nextSession) => {
          sessionStorage.setItem("nomad_user_token", nextSession.token);
          setUserSession(nextSession);
        }}
        onLogout={logoutUser}
      />
    ) : (
      loginPage
    )
  ) : path === "/about" ? (
    <About go={go} />
  ) : path === "/tours/unique" ? (
    <ToursV3
      go={go}
      city=""
      category="Festival"
      tours={tours}
      searchTerm={tourSearchTerm}
    />
  ) : path === "/trips" ? (
    <MultiDayToursPage
      go={go}
      mode={new URLSearchParams(query).get("mode") || ""}
      category={new URLSearchParams(query).get("category") || ""}
      tours={tours}
    />
  ) : /^\/trips\/\d+$/.test(path) ? (
    <MultiDayTourDetail
      go={go}
      tourId={Number(path.split("/").pop())}
      session={userSession}
      initialBooking={new URLSearchParams(query).get("booking") === "1"}
    />
  ) : path === "/tours" ? (
    new URLSearchParams(query).get("view") === "detail" ? (
      <TourDetail
        go={go}
        session={userSession}
        initialBooking={new URLSearchParams(query).get("booking") === "1"}
        city={new URLSearchParams(query).get("city") || ""}
        category={new URLSearchParams(query).get("category") || ""}
      />
    ) : (
      <ToursV3
        go={go}
        city={new URLSearchParams(query).get("city") || ""}
        category={new URLSearchParams(query).get("category") || ""}
        mode={new URLSearchParams(query).get("mode") || ""}
        tours={tours}
        searchTerm={tourSearchTerm}
      />
    )
  ) : path === "/tours/dharavi" ? (
    <TourDetail go={go} session={userSession} initialBooking={new URLSearchParams(query).get("booking") === "1"} />
  ) : /^\/tours\/\d+$/.test(path) ? (
    <TourDetail go={go} session={userSession} initialBooking={new URLSearchParams(query).get("booking") === "1"} tourId={Number(path.split("/").pop())} />
  ) : path === "/blog" ? (
    <BlogPage />
  ) : path === "/contact" ? (
    <ContactFlowV2 session={userSession} />
  ) : (
    <Home go={go} carouselTours={carouselTours} homeReviews={homeReviews} />
  );
  const closeAuthPrompt = () => {
    sessionStorage.removeItem("nomad_after_login");
    setPendingAuthDestination("");
  };
  const continueToLogin = () => {
    setPendingAuthDestination("");
    go("/login");
  };
  return (
    <CurrencyProvider apiBaseUrl={apiBaseUrl} enabled={!isAdminPath(path) && !isStaffPath(path)}>
      {!showingLogin && (
        <Header
          path={path}
          query={query}
          go={go}
          tours={tours}
          userSession={userSession}
          onUserLogout={userSession ? logoutUser : null}
          onStaffLogout={path === "/staff" && staffSession ? logoutStaff : null}
          onAdminLogout={
            path.startsWith("/admin") && adminSession ? logoutAdmin : null
          }
        />
      )}
      {page}
      {!showingLogin && (
        <>
          <Footer go={go} />
          <a
            className="floating-whatsapp"
            href={`https://wa.me/${businessWhatsAppNumber}?text=Hello%20Nomad%20Wanderers%2C%20I%20would%20like%20to%20plan%20a%20tour.`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Nomad Wanderers on WhatsApp"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.52 3.48A11.93 11.93 0 0 0 12.03 0C5.41 0 .03 5.38.03 12c0 2.12.55 4.19 1.6 6.01L0 24l6.15-1.61A11.96 11.96 0 0 0 12.03 24C18.65 24 24 18.62 24 12a11.92 11.92 0 0 0-3.48-8.52ZM12.03 21.98a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.65.96.97-3.56-.24-.37A9.94 9.94 0 1 1 12.03 21.98Zm5.45-7.44c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.69.15-.2.3-.79.98-.97 1.18-.18.2-.36.22-.66.08-.3-.15-1.27-.47-2.42-1.5a9.13 9.13 0 0 1-1.67-2.08c-.17-.3-.02-.46.13-.6.13-.13.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.69-1.66-.94-2.28-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.52.08-.79.38-.28.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.22 1.35.19 1.86.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </a>
        </>
      )}
      {pendingAuthDestination && (
        <AuthRequiredModal
          destination={pendingAuthDestination}
          onCancel={closeAuthPrompt}
          onContinue={continueToLogin}
        />
      )}
    </CurrencyProvider>
  );
}

function Header({
  path,
  query = "",
  go,
  tours,
  userSession,
  onUserLogout,
  onStaffLogout,
  onAdminLogout,
}) {
  const [toursOpen, setToursOpen] = useState(false);
  const [mumbaiToursOpen, setMumbaiToursOpen] = useState(false);
  const [delhiToursOpen, setDelhiToursOpen] = useState(false);
  const [tripsOpen, setTripsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [navSearch, setNavSearch] = useState(
    () => new URLSearchParams(query).get("search") || "",
  );
  const navigationRef = useRef(null);
  const profileMenuRef = useRef(null);
  const closeNavigationMenus = () => {
    setToursOpen(false);
    setMumbaiToursOpen(false);
    setDelhiToursOpen(false);
    setTripsOpen(false);
    setMobileNavOpen(false);
  };
  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!navigationRef.current?.contains(event.target)) {
        closeNavigationMenus();
        setUserMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        closeNavigationMenus();
        setUserMenuOpen(false);
      }
    };
    const closeMobileOnDesktop = () => {
      if (window.innerWidth > 800) setMobileNavOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeMobileOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeMobileOnDesktop);
    };
  }, []);
  useEffect(() => {
    closeNavigationMenus();
  }, [path, query]);
  useEffect(() => {
    setNavSearch(new URLSearchParams(query).get("search") || "");
  }, [query]);
  useEffect(() => {
    if (!userMenuOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!profileMenuRef.current?.contains(event.target))
        setUserMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setUserMenuOpen(false);
    };
    const closeOnScroll = () => setUserMenuOpen(false);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", closeOnScroll, true);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", closeOnScroll, true);
    };
  }, [userMenuOpen]);
  const link = (label, to, active) => {
    const destination = label === "About" ? "/about" : to;
    return (
      <button
        className={`nav-link ${label === "About" ? path === "/about" : active ? "active" : ""}`}
        onClick={() => go(destination)}
      >
        {label}
      </button>
    );
  };
  if (onAdminLogout)
    return (
      <header className="site-header admin-header">
        <nav ref={navigationRef}>
          <button className="brand" onClick={() => go("/")}>
            Nomad Wanderers
          </button>
          <div className="nav-links">
            <span className="admin-nav-label">Admin workspace</span>
          </div>
          <div className="profile-nav-menu" ref={profileMenuRef}>
            <button
              className={`profile-nav-button admin-profile-button ${path.startsWith("/admin") ? "active" : ""}`}
              onClick={() => setUserMenuOpen((current) => !current)}
              aria-label="Open admin account menu"
              aria-expanded={userMenuOpen}
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>
            {userMenuOpen && (
              <div className="profile-dropdown">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    go("/admin");
                  }}
                >
                  <span className="material-symbols-outlined">dashboard</span>
                  Workspace
                </button>
                <button className="profile-logout" onClick={onAdminLogout}>
                  <span className="material-symbols-outlined">logout</span>Log
                  out
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>
    );
  if (onStaffLogout)
    return (
      <header className="site-header">
        <nav ref={navigationRef}>
          <button className="brand" onClick={() => go("/")}>
            Nomad Wanderers
          </button>
          <div className="nav-links">
            <span className="admin-nav-label">Team workspace</span>
          </div>
          <div className="profile-nav-menu" ref={profileMenuRef}>
            <button
              className={`profile-nav-button ${path === "/staff" ? "active" : ""}`}
              onClick={() => setUserMenuOpen((current) => !current)}
              aria-label="Open team account menu"
              aria-expanded={userMenuOpen}
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>
            {userMenuOpen && (
              <div className="profile-dropdown">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    go("/staff");
                  }}
                >
                  <span className="material-symbols-outlined">work</span>Team
                  workspace
                </button>
                <button className="profile-logout" onClick={onStaffLogout}>
                  <span className="material-symbols-outlined">logout</span>Log
                  out
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>
    );
  if (path === "/admin")
    return (
      <header className="site-header">
        <nav ref={navigationRef}>
          <button className="brand" onClick={() => go("/")}>
            Nomad Wanderers
          </button>
        </nav>
      </header>
    );
  const selectTour = (destination) => {
    closeNavigationMenus();
    setUserMenuOpen(false);
    go(destination);
  };
  const selectTrip = (destination) => {
    closeNavigationMenus();
    setUserMenuOpen(false);
    go(destination);
  };
  const mobileNavigate = (destination) => {
    closeNavigationMenus();
    setUserMenuOpen(false);
    go(destination);
  };
  const usesTouchNavigation = () =>
    window.matchMedia?.("(hover: none), (pointer: coarse)").matches;
  const toggleToursMenu = () => {
    setToursOpen((current) => !current);
    setTripsOpen(false);
    setMumbaiToursOpen(false);
    setDelhiToursOpen(false);
  };
  const toggleTripsMenu = () => {
    setTripsOpen((current) => !current);
    setToursOpen(false);
    setMumbaiToursOpen(false);
    setDelhiToursOpen(false);
  };
  const toggleCityMenu = (city) => {
    if (city === "Mumbai") {
      setMumbaiToursOpen((current) => !current);
      setDelhiToursOpen(false);
      return;
    }
    setDelhiToursOpen((current) => !current);
    setMumbaiToursOpen(false);
  };
  const handleToursTrigger = () => {
    if (usesTouchNavigation()) {
      toggleToursMenu();
      return;
    }
    selectTour("/tours");
  };
  const handleTripsTrigger = () => {
    if (usesTouchNavigation()) {
      toggleTripsMenu();
      return;
    }
    if (path === "/trips") {
      toggleTripsMenu();
      return;
    }
    selectTrip("/trips");
  };
  const handleCityTrigger = (city) => {
    if (usesTouchNavigation()) {
      toggleCityMenu(city);
      return;
    }
    selectTour(`/tours?city=${city}`);
  };
  const submitTourSearch = (event) => {
    event.preventDefault();
    const searchParams = new URLSearchParams();
    if (navSearch.trim()) searchParams.set("search", navSearch.trim());
    selectTour(`/tours${searchParams.size ? `?${searchParams}` : ""}`);
  };
  const activeCity = new URLSearchParams(query).get("city");
  return (
    <header className="site-header public-header">
      <div className="contact-bar">
        <div className="contact-bar-inner">
          <div className="contact-bar-details">
            <a href="tel:+919619952139">
              <span className="material-symbols-outlined" aria-hidden="true">call</span>
              +91 96199 52139
            </a>
            <a href="mailto:wanderersnomad@gmail.com">
              <span className="material-symbols-outlined" aria-hidden="true">mail</span>
              wanderersnomad@gmail.com
            </a>
            <span className="contact-bar-item">
              <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
              Mumbai
            </span>
            {/* <span className="contact-bar-impact">
              <span className="material-symbols-outlined" aria-hidden="true">volunteer_activism</span>
              Ethical, authentic tours since 2012
            </span> */}
          </div>
          <div className="contact-bar-actions">
            <CurrencyButton />
            <form className="contact-bar-search" onSubmit={submitTourSearch} role="search">
              <label className="sr-only" htmlFor="contact-tour-search">
                Search tours
              </label>
              <input
                id="contact-tour-search"
                value={navSearch}
                onChange={(event) => setNavSearch(event.target.value)}
                placeholder="Search tours"
              />
              <button type="submit" aria-label="Search tours">
                <span className="material-symbols-outlined" aria-hidden="true">
                  search
                </span>
              </button>
            </form>
            <div className="contact-bar-socials" aria-label="Social media links">
              <a className="facebook" href="https://www.facebook.com/share/1ELaeB21ZH/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="Follow Nomad Wanderers on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.57 22v-8.74h2.93l.44-3.4h-3.37V7.69c0-.98.27-1.65 1.68-1.65h1.8V3c-.31-.04-1.38-.13-2.63-.13-2.6 0-4.38 1.59-4.38 4.5v2.49H7.1v3.4h2.94V22h3.53Z" /></svg></a>
              <a className="instagram" href="https://www.instagram.com/nomadwanderers.co?igsi=MWI5ZDlqNm5uZWpkbg==" target="_blank" rel="noreferrer" aria-label="Follow Nomad Wanderers on Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm-.17 2A3.03 3.03 0 0 0 4 7.03v9.94A3.03 3.03 0 0 0 7.03 20h9.94A3.03 3.03 0 0 0 20 16.97V7.03A3.03 3.03 0 0 0 16.97 4H7.03Zm9.25 1.5a1.22 1.22 0 1 1 0 2.44 1.22 1.22 0 0 1 0-2.44ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>
              </a>
              <a className="youtube" href="https://youtube.com/@nomadwanderersco?si=4RqnyLG1Cuk0x-tP" target="_blank" rel="noreferrer" aria-label="Follow Nomad Wanderers on YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.58 12 3.58 12 3.58s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.15 31.15 0 0 0 0 12a31.15 31.15 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12A31.15 31.15 0 0 0 24 12a31.15 31.15 0 0 0-.5-5.8ZM9.6 15.55v-7.1L15.85 12 9.6 15.55Z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <nav ref={navigationRef}>
        <button className="brand" onClick={() => go("/")}>
          Nomad Wanderers
        </button>
        <div className="nav-links">
          {link("Home", "/", path === "/")}
          <div
            className="tours-menu"
            onMouseEnter={() => {
              if (!usesTouchNavigation()) setToursOpen(true);
            }}
            onMouseLeave={() => {
              if (usesTouchNavigation()) return;
              setToursOpen(false);
              setMumbaiToursOpen(false);
              setDelhiToursOpen(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setToursOpen(false);
                setMumbaiToursOpen(false);
                setDelhiToursOpen(false);
              }
            }}
          >
            <button
              className={`nav-link tours-trigger ${path.startsWith("/tours") ? "active" : ""}`}
              onClick={handleToursTrigger}
              onFocus={() => {
                if (!usesTouchNavigation()) setToursOpen(true);
              }}
              aria-expanded={toursOpen}
              aria-haspopup="true"
            >
              Tours{" "}
              <span className="material-symbols-outlined">expand_more</span>
            </button>
            {toursOpen && (
              <div className="tours-dropdown">
                <button onClick={() => selectTour("/tours")}>All Tours</button>
                <div
                  className="nested-tour-menu"
                  onMouseEnter={() => {
                    if (!usesTouchNavigation()) setMumbaiToursOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (!usesTouchNavigation()) setMumbaiToursOpen(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleCityTrigger("Mumbai")}
                    onFocus={() => {
                      if (!usesTouchNavigation()) setMumbaiToursOpen(true);
                    }}
                    aria-expanded={mumbaiToursOpen}
                  >
                    Mumbai <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                  {mumbaiToursOpen && (
                    <div className="nested-tour-dropdown">
                      <button onClick={() => selectTour("/tours?city=Mumbai")}>All Mumbai Tours</button>
                      <button onClick={() => selectTour("/tours?city=Mumbai&category=Community")}>Mumbai Community Tours</button>
                      <button onClick={() => selectTour("/tours?city=Mumbai&category=Sightseeing")}>Mumbai Sightseeing Tours</button>
                    </div>
                  )}
                </div>
                <div
                  className="nested-tour-menu"
                  onMouseEnter={() => {
                    if (!usesTouchNavigation()) setDelhiToursOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (!usesTouchNavigation()) setDelhiToursOpen(false);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleCityTrigger("Delhi")}
                    onFocus={() => {
                      if (!usesTouchNavigation()) setDelhiToursOpen(true);
                    }}
                    aria-expanded={delhiToursOpen}
                  >
                    Delhi <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                  {delhiToursOpen && (
                    <div className="nested-tour-dropdown">
                      <button onClick={() => selectTour("/tours?city=Delhi")}>All Delhi Tours</button>
                      <button onClick={() => selectTour("/tours?city=Delhi&category=Community")}>Delhi Community Tours</button>
                      <button onClick={() => selectTour("/tours?city=Delhi&category=City")}>Delhi Sightseeing</button>
                    </div>
                  )}
                </div>
                <span className="dropdown-divider" />
                <button onClick={() => selectTour("/tours/unique")}>
                  Festive Experiences
                </button>
              </div>
            )}
          </div>
          <div
            className="trips-menu"
            onMouseEnter={() => {
              if (!usesTouchNavigation()) setTripsOpen(true);
            }}
            onMouseLeave={() => {
              if (!usesTouchNavigation()) setTripsOpen(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setTripsOpen(false);
              }
            }}
          >
            <button
              className={`nav-link trips-trigger ${path === "/trips" ? "active" : ""}`}
              onClick={handleTripsTrigger}
              onFocus={() => {
                if (!usesTouchNavigation()) setTripsOpen(true);
              }}
              aria-expanded={tripsOpen}
              aria-haspopup="true"
            >
              Multi-Day Tours
              <span className="material-symbols-outlined">expand_more</span>
            </button>
            {tripsOpen && (
              <div className="trips-dropdown">
                <button onClick={() => selectTrip("/trips")}>All Multi-Day Tours</button>
                <button onClick={() => selectTrip("/trips?category=North%20India")}>
                  North India Tours
                </button>
                <button onClick={() => selectTrip("/trips?category=South%20India")}>
                  South India Tours
                </button>
              </div>
            )}
          </div>
          {link("About", "/", false)}
          {link("Contact", "/contact", path === "/contact")}
          {link("Blog", "/blog", path === "/blog")}
        </div>
        <div className="mobile-quick-actions" aria-label="Quick contact actions">
          <button onClick={() => go("/tours")} aria-label="Search tours">
            <span className="material-symbols-outlined" aria-hidden="true">search</span>
          </button>
          <a href="tel:+919619952139" aria-label="Call Nomad Wanderers">
            <span className="material-symbols-outlined" aria-hidden="true">call</span>
          </a>
          <a href="mailto:wanderersnomad@gmail.com" aria-label="Email Nomad Wanderers">
            <span className="material-symbols-outlined" aria-hidden="true">mail</span>
          </a>
        </div>
        <button className="nav-plan-button" onClick={() => go("/contact?intent=custom")}>Plan Your Trip</button>
        {userSession ? (
          <div className="profile-nav-menu" ref={profileMenuRef}>
            <button
              className={`profile-nav-button ${path === "/account" ? "active" : ""}`}
              onClick={() => setUserMenuOpen((current) => !current)}
              aria-label="Open account menu"
              aria-expanded={userMenuOpen}
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>
            {userMenuOpen && (
              <div className="profile-dropdown">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    go("/account");
                  }}
                >
                  <span className="material-symbols-outlined">luggage</span>My
                  journeys
                </button>
                <button className="profile-logout" onClick={onUserLogout}>
                  <span className="material-symbols-outlined">logout</span>Log
                  out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            className="profile-nav-button"
            onClick={() => go("/login")}
            aria-label="Sign in or create an account"
          >
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        )}
        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileNavOpen((current) => !current)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-navigation"
        >
          <span className="material-symbols-outlined">
            {mobileNavOpen ? "close" : "menu"}
          </span>
        </button>
        {mobileNavOpen && (
          <div id="mobile-navigation" className="mobile-nav-menu">
            <div className="mobile-currency-control"><CurrencyButton /></div>
            <button
              className={path === "/" ? "active" : ""}
              onClick={() => mobileNavigate("/")}
            >
              Home
            </button>
            <span>Tours</span>
            <button
              className={path === "/tours" && !activeCity ? "active" : ""}
              onClick={() => mobileNavigate("/tours")}
            >
              All Tours
            </button>
            <button
              className={path === "/tours" && activeCity === "Mumbai" ? "active trip-option" : "trip-option"}
              onClick={() => mobileNavigate("/tours?city=Mumbai")}
            >
              Mumbai
            </button>
            <button
              className="trip-option nested-trip-option"
              onClick={() => mobileNavigate("/tours?city=Mumbai&category=Community")}
            >
              Mumbai Community Tours
            </button>
            <button
              className="trip-option nested-trip-option"
              onClick={() => mobileNavigate("/tours?city=Mumbai&category=Sightseeing")}
            >
              Mumbai Sightseeing Tours
            </button>
            <button
              className={path === "/tours" && activeCity === "Delhi" ? "active trip-option" : "trip-option"}
              onClick={() => mobileNavigate("/tours?city=Delhi")}
            >
              Delhi
            </button>
            <button
              className="trip-option nested-trip-option"
              onClick={() => mobileNavigate("/tours?city=Delhi&category=Community")}
            >
              Delhi Community Tours
            </button>
            <button
              className="trip-option nested-trip-option"
              onClick={() => mobileNavigate("/tours?city=Delhi&category=City")}
            >
              Delhi Sightseeing
            </button>
            <button
              className={path === "/tours/unique" ? "active trip-option" : "trip-option"}
              onClick={() => mobileNavigate("/tours/unique")}
            >
              Festive Experiences
            </button>
            <span>Multi-Day Tours</span>
            <button
              className={path === "/trips" && !new URLSearchParams(query).get("mode") && !new URLSearchParams(query).get("category") ? "active trip-option" : "trip-option"}
              onClick={() => mobileNavigate("/trips")}
            >
              All Multi-Day Tours
            </button>
            <button
              className={new URLSearchParams(query).get("category") === "North India" ? "active trip-option nested-trip-option" : "trip-option nested-trip-option"}
              onClick={() => mobileNavigate("/trips?category=North%20India")}
            >
              North India Tours
            </button>
            <button
              className={new URLSearchParams(query).get("category") === "South India" ? "active trip-option nested-trip-option" : "trip-option nested-trip-option"}
              onClick={() => mobileNavigate("/trips?category=South%20India")}
            >
              South India Tours
            </button>
            <button
              className={path === "/contact" && new URLSearchParams(query).get("intent") === "custom" ? "active trip-option" : "trip-option"}
              onClick={() => mobileNavigate("/contact?intent=custom")}
            >
              Plan Your Trip
            </button>
            <button
              className={path === "/about" ? "active" : ""}
              onClick={() => mobileNavigate("/about")}
            >
              About
            </button>
            <button
              className={path === "/contact" ? "active" : ""}
              onClick={() => mobileNavigate("/contact")}
            >
              Contact
            </button>
            <button
              className={path === "/blog" ? "active" : ""}
              onClick={() => mobileNavigate("/blog")}
            >
              Blog
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

function Hero({ children, image = images.gateway, className = "" }) {
  return (
    <section
      className={`hero-section ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4, 25, 25, .85), rgba(4,25,25,.38)), url(${image})`,
      }}
    >
      {children}
    </section>
  );
}
function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}
function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [expandedBlogIds, setExpandedBlogIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const toggleBlogDescription = (blogId) => {
    setExpandedBlogIds((current) => {
      const next = new Set(current);
      if (next.has(blogId)) {
        next.delete(blogId);
      } else {
        next.add(blogId);
      }
      return next;
    });
  };

  useEffect(() => {
    let active = true;
    fetch(`${apiBaseUrl}/api/blogs`, { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json().catch(() => []);
        if (!response.ok) throw new Error(formatApiError(body.detail, "Unable to load blog posts."));
        if (active) setBlogs(Array.isArray(body) ? body : []);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="top-space blog-page">
      <section className="city-tour-intro blog-page-intro">
        <div className="city-tour-hero">
          <img src={mumbaiBlogHero} alt="Mumbai city landmarks, local train and street life" />
          <div className="city-tour-hero-content">
            <h1>Blog</h1>
            <p>Stories, places & travel inspiration</p>
          </div>
        </div>
      </section>
      <section className="section blog-page-content">
        <div className="blog-page-heading">
          <Eyebrow>Nomad journal</Eyebrow>
          <h2>Discover India through local stories.</h2>
          <p>Travel ideas, local perspectives, and the people who make every place special.</p>
        </div>
        {loading ? (
          <p className="lead">Loading stories...</p>
        ) : error ? (
          <p className="form-error">{error}</p>
        ) : blogs.length ? (
          <div className="blog-grid">
            {blogs.map((blog) => {
              const description = String(blog.description || "");
              const canExpandDescription =
                description.length > 220 ||
                description.split(/\n\s*\n/).filter(Boolean).length > 3;
              const isDescriptionExpanded = expandedBlogIds.has(blog.id);
              const descriptionId = `blog-description-${blog.id}`;

              return (
                <article className="blog-card" key={blog.id}>
                  <img src={blog.image_url} alt={blog.title} />
                  <div className="blog-card-copy">
                    <p className="blog-card-date">
                      {blog.created_at
                        ? new Date(blog.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
                        : "Nomad Wanderers"}
                      {blog.author_name?.trim() && ` | ${blog.author_name.trim()}`}
                    </p>
                    <h2>{blog.title}</h2>
                    <p
                      id={descriptionId}
                      className={`blog-card-description${canExpandDescription && !isDescriptionExpanded ? " is-clamped" : ""}`}
                    >
                      {description}
                    </p>
                    {canExpandDescription && (
                      <button
                        className="blog-card-read-more"
                        type="button"
                        aria-controls={descriptionId}
                        aria-expanded={isDescriptionExpanded}
                        onClick={() => toggleBlogDescription(blog.id)}
                      >
                        {isDescriptionExpanded ? "Show Less" : "Read More"}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="blog-empty">
            <h2>Stories are coming soon.</h2>
            <p>Check back soon for travel ideas and local perspectives from Nomad Wanderers.</p>
          </div>
        )}
      </section>
    </main>
  );
}

function About() {
  const principles = [
    [
      "verified",
      "Authenticity",
      "We create experiences that go beyond the usual tourist trail, offering genuine insights into India's people, places, and everyday life.",
    ],
    [
      "location_on",
      "Local Expertise",
      "Our passionate local guides bring every destination to life with their knowledge, personal stories, and deep connection to the communities they call home.",
    ],
    [
      "diversity_3",
      "Cultural Respect",
      "We celebrate India's rich diversity through meaningful, respectful exchanges with its traditions, food, and communities.",
    ],
    [
      "volunteer_activism",
      "Community First",
      "We believe tourism should benefit the people who make each destination unique by supporting local businesses, artisans, and communities.",
    ],
    [
      "eco",
      "Responsible Tourism",
      "We are committed to preserving India's cultural and natural heritage while promoting sustainable and ethical tourism practices.",
    ],
    [
      "handshake",
      "Trust & Transparency",
      "From your first inquiry to the end of your journey, we deliver reliable service, transparent communication, and memorable experiences.",
    ],
  ];
  return (
    <main className="top-space">
      <Hero image={images.mumbai} className="about-hero">
        <div className="hero-content">
          <Eyebrow>Our story</Eyebrow>
          <h1>
            India is best met <em>slowly.</em>
          </h1>
          <p>
            Nomad Wanderers creates thoughtful, locally led experiences for
            travellers who want more than a checklist.
          </p>
        </div>
      </Hero>
      <section className="section about-intro">
        <div className="about-photo">
          <img className="founder-portrait" src={founderPortrait} alt="Raj, founder of Nomad Wanderers" />
        </div>
        <div className="about-copy">
          <Eyebrow>Founded in Mumbai</Eyebrow>
          <h2>Built from a love of showing people the real city.</h2>
          <p>
            Nomad Wanderers began with a simple idea—to share the real India
            through the eyes of those who call it home. Founded by Rajesh,
            better known as Raj, who was born and raised in Dharavi, Mumbai,
            the journey started with a passion for introducing travellers to
            his community beyond stereotypes and headlines.
          </p>
          <p>
            Over the past 12+ years, that passion has grown into a deep
            understanding of India's history, culture, and diverse traditions.
            From leading immersive experiences through Mumbai to exploring the
            ancient wonders of Ajanta and Ellora and designing journeys across
            North and South India, Raj's vision has remained the same—to help
            travellers experience India beyond the guidebooks.
          </p>
          <p>
            Today, Nomad Wanderers creates thoughtfully curated private
            journeys that connect visitors with India's iconic landmarks,
            hidden gems, local communities, and authentic everyday life. Every
            experience is built on genuine local knowledge, meaningful
            connections, and the stories, people, and traditions that make
            India truly extraordinary.
          </p>
        </div>
      </section>
      <section className="section about-principles">
        <div className="section-heading">
          <Eyebrow>Our core values</Eyebrow>
          <h2>Why Choose Nomad Wanderers?</h2>
          <p className="lead">
            Thoughtful travel starts with real connection, respect, and people
            who know every place by heart.
          </p>
        </div>
        <div className="about-principle-grid">
          {principles.map(([icon, title, text]) => (
            <article key={title}>
              <span className="material-symbols-outlined">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="about-quote">
        <div>
          <span>“</span>
          <blockquote>
            We do not just show you where to go. We help you understand why a
            place matters.
          </blockquote>
          <p>— Raj, Founder</p>
        </div>
      </section>
    </main>
  );
}

function SimplifiedAbout() {
  return (
    <main className="top-space">
      <section className="section about-copy about-page-copy">
        <p>
          Nomad Wanderers began with a simple idea—to share the real India through the eyes of those who call it home. Founded by Rajesh, better known as Raj, who was born and raised in Dharavi, Mumbai, the journey started with a passion for introducing travellers to his community beyond stereotypes and headlines.
        </p>
        <p>
          Over the past 12+ years, that passion has grown into a deep understanding of India&apos;s history, culture, and diverse traditions. From leading immersive experiences through Mumbai to exploring the ancient wonders of Ajanta and Ellora and designing journeys across North and South India, Raj&apos;s vision has remained the same—to help travellers experience India beyond the guidebooks.
        </p>
        <p>
          Today, Nomad Wanderers creates thoughtfully curated private journeys that connect visitors with India&apos;s iconic landmarks, hidden gems, local communities, and authentic everyday life. Every experience is built on genuine local knowledge, meaningful connections, and the stories, people, and traditions that make India truly extraordinary.
        </p>
      </section>
    </main>
  );
}

function RoadTripNotification({ go }) {
  return (
    <aside className="road-trip-promo" role="status">
      <img src={roadTripCar} alt="Car on a scenic road trip" />
      <div>
        <span>Ready when you are</span>
        <strong>Let’s take the scenic route.</strong>
        <button onClick={() => go("/contact")}>Plan a trip →</button>
      </div>
    </aside>
  );
}

function OfferCountdown({ seconds, onClose }) {
  const hours = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");
  return (
    <aside className="offer-countdown" role="status" aria-live="polite">
      <button onClick={onClose} aria-label="Close offer">
        ×
      </button>
      <span className="material-symbols-outlined">hourglass_top</span>
      <div>
        <small>Offer Ends In</small>
        <strong>
          {hours} <i>:</i> {minutes} <i>:</i> {remainingSeconds}
        </strong>
      </div>
    </aside>
  );
}

function TravellerReviewCard({ review }) {
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  const initials = (review.name || "Guest")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();
  const reviewCopy = review.review_point || review.review || review.text || "";

  return (
    <blockquote className="home-review-card">
      <div className="home-review-topline">
        <span className="home-review-avatar" aria-hidden="true">{initials}</span>
        <span className="home-review-rating" aria-label={`${rating.toFixed(1)} out of 5`}>
          <span className="home-review-rating-dots" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <i className={index < Math.round(rating) ? "is-filled" : ""} key={index} />
            ))}
          </span>
          <b>{rating.toFixed(1)}</b>
        </span>
      </div>
      {review.review_heading && <h3 className="home-review-heading">{review.review_heading}</h3>}
      <p className={`home-review-copy${review.link ? "" : " home-review-copy-full"}`}>{reviewCopy}</p>
      {review.link && (
        <a className="home-review-read-more" href={review.link} target="_blank" rel="noreferrer">
          Read more
        </a>
      )}
      <div className="home-review-scores" aria-label="Review category ratings out of 5">
        <span>Guide <b>{review.guide_rating}</b></span>
        <span>Meeting or pickup <b>{review.meeting_or_pickup_rating}</b></span>
        <span>Value for money <b>{review.value_for_money_rating}</b></span>
      </div>
      <footer className="home-review-footer">
        <span className="home-review-author">
          <span className="home-review-avatar home-review-avatar-small" aria-hidden="true">{initials}</span>
          <span className="home-review-byline">
            <b>{review.name}</b>
            {review.date && <small>{review.date}</small>}
          </span>
        </span>
        {review.link && (
          <a className="home-review-source" href={review.link} target="_blank" rel="noreferrer">
            {review.source || "Review site"} <span aria-hidden="true">↗</span>
          </a>
        )}
        {!review.link && review.source && <span className="home-review-source">{review.source}</span>}
      </footer>
    </blockquote>
  );
}

function Home({ go, carouselTours = [], homeReviews = [] }) {
  const [showRoadTrip, setShowRoadTrip] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [welcomeExpanded, setWelcomeExpanded] = useState(false);
  const [offerSeconds, setOfferSeconds] = useState(3 * 60 * 60 + 15 * 60 + 24);
  useEffect(() => {
    let hideRoadTripTimer;
    const roadTripTimer = window.setTimeout(() => {
      setShowRoadTrip(true);
      hideRoadTripTimer = window.setTimeout(
        () => setShowRoadTrip(false),
        6_500,
      );
    }, 24_000);
    return () => {
      window.clearTimeout(roadTripTimer);
      window.clearTimeout(hideRoadTripTimer);
    };
  }, []);
  useEffect(() => {
    const offerTimer = window.setTimeout(() => setShowOffer(true), 12_000);
    return () => window.clearTimeout(offerTimer);
  }, []);
  useEffect(() => {
    if (!showOffer) return undefined;
    const countdownTimer = window.setInterval(
      () => setOfferSeconds((current) => Math.max(0, current - 1)),
      1_000,
    );
    return () => window.clearInterval(countdownTimer);
  }, [showOffer]);
  const values = [
    [
      "verified",
      "Authenticity",
      "We create experiences that go beyond the usual tourist trail, offering genuine insights into India's people, places, and everyday life.",
    ],
    [
      "location_on",
      "Local Expertise",
      "Our passionate local guides bring every destination to life with their knowledge, personal stories, and deep connection to the communities they call home.",
    ],
    [
      "diversity_3",
      "Cultural Respect",
      "We celebrate India's rich diversity by encouraging meaningful, respectful, and immersive cultural exchanges with every experience.",
    ],
    [
      "volunteer_activism",
      "Community First",
      "We believe tourism should benefit the people who make each destination unique by supporting local businesses, artisans, and communities.",
    ],
    [
      "eco",
      "Responsible Tourism",
      "We are committed to preserving India's cultural and natural heritage while promoting sustainable and ethical tourism practices.",
    ],
    [
      "handshake",
      "Trust & Transparency",
      "From your first inquiry to the end of your journey, we are dedicated to reliable service, transparent communication, and memorable experiences.",
    ],
  ];
  return (
    <main className="home-page">
      {showRoadTrip && <RoadTripNotification go={go} />}
      {showOffer && (
        <OfferCountdown
          seconds={offerSeconds}
          onClose={() => setShowOffer(false)}
        />
      )}
      <section className="home-carousel-section">
        <HomeTourCarousel go={go} tours={carouselTours} />
      </section>
      <section className="home-welcome">
        <div className="home-welcome-copy">
          <Eyebrow>Beyond the guidebooks</Eyebrow>
          <h1>
            Feel at home,
            <br />
            <em>wherever you wander.</em>
          </h1>
          <p className="home-welcome-story">
            We create locally led journeys that connect you with India's people,
            places, food, and everyday stories—beyond the guidebooks.
          {welcomeExpanded && (
            <>
              <span className="home-welcome-story-extra">
                At Nomad Wanderers, we believe travel is about more than visiting
                landmarks—it's about connecting with the people, stories, and
                everyday life that make India extraordinary. Founded by a passionate
                local guide with years of experience hosting travellers from around
                the world, we combine iconic sights with hidden gems, authentic food,
                cultural encounters, and local perspectives.
              </span>
              <span className="home-welcome-story-extra">
                From the snow-capped valleys of Kashmir to the tranquil backwaters
                of Kerala and the vibrant landscapes of Gujarat and Assam, our vision
                is to showcase India's diversity through thoughtfully curated journeys.
              </span>
              <span className="home-welcome-story-extra">
                Every experience is rooted in genuine local connections. We invite
                you to experience India through the eyes of the people who call it
                home, creating journeys that are immersive, meaningful, and memorable.
              </span>
            </>
          )}
          {" "}
          <button
            className="home-welcome-more"
            type="button"
            onClick={() => setWelcomeExpanded((current) => !current)}
            aria-expanded={welcomeExpanded}
          >
            {welcomeExpanded ? "See less" : "See more"}
          </button>
          </p>
          <button className="primary-button" onClick={() => go("/tours")}>
            Explore our experiences <span>→</span>
          </button>
        </div>
      </section>
      <section className="section intro">
        <div className="section-heading">
          <Eyebrow>Local Insights</Eyebrow>
          <h2>Why Choose Nomad Wanderers?</h2>
        </div>
        <div className="value-grid">
          {values.map(([icon, title, text]) => (
            <article className="value-card" key={title}>
              <span className="icon-circle material-symbols-outlined">
                {icon}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section soft">
        <div className="section-heading split-heading">
          <div>
            <Eyebrow>Explore by destination</Eyebrow>
            <h2>Two cities. Countless ways in.</h2>
          </div>
          <button className="text-button" onClick={() => go("/tours")}>
            View all experiences →
          </button>
        </div>
        <div className="city-pair">
          <button className="city-card" onClick={() => go("/tours?city=Mumbai")}>
            <img src={images.city} alt="Mumbai skyline" />
            <span>
              <b>Mumbai</b>
              <small>Markets, neighbourhoods, food & community</small>
            </span>
          </button>
          <button className="city-card" onClick={() => go("/tours?city=Delhi")}>
            <img src={images.delhi} alt="Delhi architecture" />
            <span>
              <b>Delhi</b>
              <small>Heritage, street life, stories & flavours</small>
            </span>
          </button>
        </div>
      </section>
      <section className="section soft experience-strip">
        <div className="section-heading split-heading">
          <div>
            <Eyebrow>The Experiences</Eyebrow>
            <h2>Our Popular Tours</h2>
          </div>
          <button className="text-button" onClick={() => go("/tours")}>
            Browse tours →
          </button>
        </div>
        <div className="feature-grid">
          <TourFeature
            title="City Essentials"
            text="A comprehensive journey through Mumbai's most iconic landmarks and historic narratives."
            image={images.city}
            large
          />
          <TourFeature
            title="Market & Senses"
            text="Explore the vibrant colors of Crawford Market."
            image={images.market}
          />
          <TourFeature
            title="Dharavi Inside"
            text="An educational look at local industry."
            image={images.dharavi}
            onClick={() => go("/tours/dharavi")}
          />
        </div>
      </section>
      <section className="section custom-travel">
        <div className="custom-copy">
          <Eyebrow>More than a day trip</Eyebrow>
          <h2>
            Your India,
            <br />
            <em>your itinerary.</em>
          </h2>
          <p>
            Planning a multi-day journey? We manage every detail —
            accommodation, domestic transport, sightseeing, local guides, and
            the experiences that make a route yours.
          </p>
          <button
            className="primary-button"
            onClick={() => go("/contact?intent=custom")}
          >
            Plan Your Trip <span>→</span>
          </button>
        </div>
        <div className="custom-steps">
          {[
            [
              "01",
              "Tell us your story",
              "Your interests, pace, budget, and wish list.",
            ],
            [
              "02",
              "We shape the route",
              "A considered itinerary with the right local moments.",
            ],
            [
              "03",
              "Travel with confidence",
              "One trusted team from first plan to final day.",
            ],
          ].map(([number, title, text]) => (
            <article key={number}>
              <b>{number}</b>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section story" id="story">
        <div className="story-photo">
          <img className="founder-portrait" src={founderPortrait} alt="Raj, your local guide" />
        </div>
        <div className="story-copy">
          <Eyebrow>The Heart of Nomad Wanderers</Eyebrow>
          <h2>Our Story</h2>
          <p>
            Nomad Wanderers began with a simple idea—to share the real India
            through the eyes of those who call it home. Founded by Rajesh,
            better known as Raj, who was born and raised in Dharavi, Mumbai,
            the journey started with a passion for introducing travellers to
            his community beyond stereotypes and headlines.
          </p>
          <p>
            Over the past 12+ years, that passion has grown into a deep
            understanding of India's history, culture, and diverse traditions.
            From leading immersive experiences through Mumbai to exploring the
            ancient wonders of Ajanta and Ellora and designing journeys across
            North and South India, Raj's vision has remained the same—to help
            travellers experience India beyond the guidebooks.
          </p>
          <p>
            Today, Nomad Wanderers creates thoughtfully curated private
            journeys that connect visitors with India's iconic landmarks,
            hidden gems, local communities, and authentic everyday life. Every
            experience is built on genuine local knowledge, meaningful
            connections, and the stories, people, and traditions that make
            India truly extraordinary.
          </p>
          <div className="stats">
            <div>
              <b>5,000+</b>
              <span>Tours guided</span>
            </div>
            <div>
              <b>5</b>
              <span>Star rating</span>
            </div>
            <div>
              <b>12+</b>
              <span>Years of experience</span>
            </div>
          </div>
          <button className="text-button" onClick={() => go("/contact")}>
            Meet the team →
          </button>
        </div>
      </section>
      <section className="section testimonials legacy-testimonials">
        <Eyebrow>Traveller stories</Eyebrow>
        <h2>Loved by curious travellers</h2>
        <div className="quote-grid">
          {[
            [
              "“Raj’s local knowledge made our Dharavi tour the highlight of our trip.”",
              "Sarah M.",
              "United Kingdom",
            ],
            [
              "“The dawn bicycle tour was magical. Highly professional and truly memorable.”",
              "David L.",
              "Australia",
            ],
            [
              "“Professional, safe, and authentic. We saw the real Mumbai.”",
              "Elena K.",
              "Germany",
            ],
          ].map(([quote, name, place]) => (
            <blockquote key={name}>
              <span>“</span>
              <p>{quote.replaceAll("“", "").replaceAll("”", "")}</p>
              <footer>
                <b>{name}</b>
                <small>{place}</small>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
      {homeReviews.length > 0 && (
        <section className="section testimonials">
          <Eyebrow>Traveller stories</Eyebrow>
          <h2>Loved by curious travellers.</h2>
          <div className="quote-grid">
            {homeReviews.slice(0, 3).map((review) => (
              <TravellerReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function TourFeature({ title, text, image, large, onClick }) {
  return (
    <button
      className={`tour-feature ${large ? "large" : ""}`}
      onClick={onClick}
    >
      <img src={image} alt="" />
      <span className="tile-overlay" />
      <span className="tile-copy">
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
    </button>
  );
}

const homeFeaturedTours = [
  {
    title: "Mumbai City Essentials",
    city: "Mumbai",
    description:
      "A locally led introduction to Mumbai’s landmark views, historic streets and everyday stories.",
    image: images.city,
    duration: "8 hours",
    price: "₹3,200",
    highlights: ["Gateway of India", "Marine Drive", "Local lunch"],
  },
  {
    title: "South Mumbai Heritage Walk",
    city: "Mumbai",
    description:
      "Walk through Kala Ghoda, the Fort district and Mumbai’s grand colonial landmarks with a local history guide.",
    image: images.heritage,
    duration: "6 hours",
    price: "₹2,600",
    highlights: ["Kala Ghoda", "Colonial architecture", "Local chai"],
  },
  {
    title: "Dharavi Inside",
    city: "Mumbai",
    description:
      "A respectful, resident-led perspective on local enterprise, craft and community in Dharavi.",
    image: images.dharavi,
    duration: "3 hours",
    price: "₹1,500",
    highlights: ["Resident guide", "Local industry", "Community perspective"],
  },
  {
    title: "Delhi City Discovery",
    city: "Delhi",
    description:
      "Discover the contrast of old and new Delhi, from bustling bazaars to grand avenues.",
    image: images.delhi,
    duration: "8 hours",
    price: "₹3,400",
    highlights: ["Old Delhi", "India Gate", "Private transport"],
  },
];

function HomeTourCarousel({ go, tours = [] }) {
  const carouselItems = tours.length ? tours : homeFeaturedTours;
  const [activeIndex, setActiveIndex] = useState(0);
  const tour = carouselItems[activeIndex % carouselItems.length];
  const changeTour = (direction) =>
    setActiveIndex(
      (current) =>
        (current + direction + carouselItems.length) % carouselItems.length,
    );
  useEffect(() => {
    setActiveIndex(0);
  }, [tours]);
  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveIndex((current) => (current + 1) % carouselItems.length),
      5_000,
    );
    return () => window.clearInterval(timer);
  }, [carouselItems.length]);
  return (
    <section className="home-tour-carousel" aria-label="Popular tours carousel">
      <div className="home-tour-carousel-card" key={tour.title}>
        <div className="home-tour-carousel-image">
          <img src={tour.image} alt="" />
        </div>
        <div className="home-tour-carousel-content">
          <h3>{tour.title}</h3>
          <button
            className="primary-button"
            onClick={() => tour.id
              ? go(`/tours/${tour.id}?booking=1`)
              : go(`/contact?intent=book&tour=${encodeURIComponent(tour.title)}`)}
          >
            Book this tour →
          </button>
        </div>
        <button
          className="home-carousel-arrow previous"
          onClick={() => changeTour(-1)}
          aria-label="Show previous tour"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            chevron_left
          </span>
        </button>
        <button
          className="home-carousel-arrow next"
          onClick={() => changeTour(1)}
          aria-label="Show next tour"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            chevron_right
          </span>
        </button>
        <div className="home-carousel-pagination">
          {carouselItems.map((item, index) => (
            <button
              key={item.id || item.title}
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${item.title}`}
              aria-current={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tours({ go, tours }) {
  const [filter, setFilter] = useState("All experiences");
  const filterOptions = [
    "All experiences",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Full Day Trip",
    "Multi-Day Trip",
    "Shared",
    "Private",
  ];
  const displayed =
    filter === "All experiences"
      ? tours
      : tours.filter((tour) =>
          [tour.city, tour.trip_type, tour.mode, tour.category].includes(
            filter,
          ),
        );
  return (
    <main className="top-space">
      <section className="section tours-page">
        <Eyebrow>Locally led across India</Eyebrow>
        <h1>Curated Experiences</h1>
        <p className="lead">
          Browse one-day and weekly tours in Mumbai, Delhi and Hyderabad, then
          choose the shared or private format that suits you.
        </p>
        <div className="filters">
          {filterOptions.map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="tour-grid">
          {displayed.map((tour) => (
            <article
              className={`tour-card ${tour.featured ? "featured" : ""}`}
              key={tour.title}
            >
              <div className="tour-image">
                <img src={tour.image} alt="" />
                {tour.tag && <span>{tour.tag}</span>}
              </div>
              <div className="tour-body">
                <div className="tour-meta">
                  <span>⌖ {tour.city}</span>
                  <span>
                    {formatTripType(tour.trip_type)} · {tour.mode}
                  </span>
                </div>
                <h2>{tour.title}</h2>
                <p>{tour.text}</p>
                <div className="tour-details">
                  <span>◷ {tour.duration}{formatTripType(tour.trip_type) && ` / ${formatTripType(tour.trip_type)}`}</span>
                  <strong>
                    {tour.price}
                    <small> / person</small>
                  </strong>
                </div>
                <div className="highlight-list">
                  {tour.highlights.map((highlight, index) => (
                    <span key={`${getTourHighlightTitle(highlight)}-${index}`}>✓ {getTourHighlightTitle(highlight)}</span>
                  ))}
                </div>
                <button
                  className={tour.dark ? "dark-button" : "outline-button"}
                  onClick={() =>
                    tour.title === "Dharavi Slum Tours"
                      ? go("/tours/dharavi?booking=1")
                      : go(
                          `/contact?intent=book&tour=${encodeURIComponent(tour.title)}`,
                        )
                  }
                >
                  {tour.featured
                    ? "Book this tour →"
                    : "Book this experience →"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="booking-benefits">
        <div>
          <span className="material-symbols-outlined">verified_user</span>
          <b>Trusted local hosts</b>
          <small>Guides who live the story</small>
        </div>
        <div>
          <span className="material-symbols-outlined">groups</span>
          <b>Small groups</b>
          <small>More time for real connection</small>
        </div>
        <div>
          <span className="material-symbols-outlined">event_available</span>
          <b>Flexible booking</b>
          <small>Free cancellation up to 24h</small>
        </div>
        <div>
          <span className="material-symbols-outlined">support_agent</span>
          <b>Local support</b>
          <small>One team from plan to return</small>
        </div>
      </section>
    </main>
  );
}

function ToursV2({ go, tours }) {
  const [filter, setFilter] = useState("All experiences");
  const [search, setSearch] = useState("");
  const filters = [
    "All experiences",
    "Heritage",
    "Food",
    "Culture",
    "Cultural",
    "Walking",
    "Adventure",
    "Shared",
    "Private",
  ];
  const normalizedSearch = search.trim().toLowerCase();
  const displayed = tours.filter((tour) => {
    const matchesFilter =
      filter === "All experiences" ||
      tour.mode === filter ||
      tour.category.toLowerCase().includes(filter.toLowerCase());
    const searchableText =
      `${tour.title} ${tour.description} ${tour.category}`.toLowerCase();
    return (
      matchesFilter &&
      (!normalizedSearch || searchableText.includes(normalizedSearch))
    );
  });
  return (
    <main className="top-space">
      <section className="section tours-page">
        <Eyebrow>Find your kind of day</Eyebrow>
        <h1>Curated Experiences</h1>
        <p className="lead">
          Browse local experiences by the stories you want to take home—from
          heritage streets and food trails to culture-led walks.
        </p>
        <div className="tour-browser-tools">
          <label className="tour-search">
            <span className="material-symbols-outlined">search</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search experiences"
              aria-label="Search experiences"
            />
          </label>
          <div className="filters" aria-label="Filter experiences">
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {displayed.length ? (
          <div className="tour-grid">
            {displayed.map((tour) => (
              <article
                className={`tour-card ${tour.featured ? "featured" : ""}`}
                key={tour.id}
              >
                <div className="tour-image">
                  <img src={tour.image} alt="" />
                  {tour.tag && <span>{tour.tag}</span>}
                </div>
                <div className="tour-body">
                  <div className="tour-meta">
                    <span>{["festival", "unique"].includes(String(tour.category).toLowerCase()) ? "Festive" : tour.category}</span>
                    <span>{tour.mode}</span>
                  </div>
                  <h2>{tour.title}</h2>
                  <p>{tour.text}</p>
                  <div className="tour-details">
                    <span>{tour.duration}{formatTripType(tour.trip_type) && ` / ${formatTripType(tour.trip_type)}`}</span>
                    <strong>
                      {tour.price}
                      <small> / person</small>
                    </strong>
                  </div>
                  <div className="highlight-list">
                  {tour.highlights.map((highlight, index) => (
                    <span key={`${getTourHighlightTitle(highlight)}-${index}`}>✓ {getTourHighlightTitle(highlight)}</span>
                    ))}
                  </div>
                  <button
                    className={tour.dark ? "dark-button" : "outline-button"}
                    onClick={() =>
                      go(
                        `/contact?intent=book&tour=${encodeURIComponent(tour.title)}`,
                      )
                    }
                  >
                    Book this tour →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="admin-empty tour-empty">
            <h2>No experiences found</h2>
            <p>
              Try a different interest or search term, or let us design a
              journey around what you love.
            </p>
            <button
              className="outline-button"
              onClick={() => go("/contact?intent=custom")}
            >
              Plan Your Trip
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

function PublicPagination({ page, total, pageSize, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (total === 0) return null;
  return (
    <div className="public-pagination">
      <span>
        Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)}{" "}
        of {total} experiences
      </span>
      <div>
        <button onClick={() => onChange(page - 1)} disabled={page === 1}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

function ToursV3({
  go,
  city,
  category = "",
  mode = "",
  tours = [],
  searchTerm = "",
}) {
  const [filter, setFilter] = useState("All experiences");
  const search = searchTerm;
  const [page, setPage] = useState(1);
  const [results, setResults] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const normalizedCategory = String(category).trim().toLowerCase();
  const isFestiveCollection = ["festival", "unique"].includes(normalizedCategory);
  const matchesSelectedCategory = useCallback((tour, selectedCategory) => {
    if (!selectedCategory) return true;
    const selectedCategories = selectedCategory === "Festival"
      ? ["festival", "unique"]
      : [String(selectedCategory).trim().toLowerCase()];
    const tourCategories = [
      tour.category,
      ...(Array.isArray(tour.categories) ? tour.categories : []),
    ]
      .filter(Boolean)
      .map((tourCategory) => String(tourCategory).trim().toLowerCase());
    return tourCategories.some((tourCategory) => selectedCategories.includes(tourCategory));
  }, []);
  const filters = [
    "All experiences",
    "Heritage",
    "Food",
    "Culture",
    "Walking",
    "Adventure",
    "Community",
    "City",
    "Sightseeing",
    "Festival",
    "Shared",
    "Private",
  ];
  const categoryTitle = isFestiveCollection
    ? "Festive Experiences"
    : category
      ? `${category} Tours`
      : "Curated Experiences";
  const cityTourContent = {
    Mumbai: {
      image: images.mumbai,
      imageAlt: "Visitors exploring Mumbai near the Gateway of India",
      title: "Mumbai City Tours",
      subtitle: "Discover the real Mumbai",
      heading: "Why choose our Mumbai City Tours?",
      description: [
        "Mumbai is a city of endless contrasts, and the best way to experience it is on your own terms. Whether you choose a shared experience or a private tour, every journey is thoughtfully designed to help you discover the city in a meaningful way. Whether you're curious about local neighbourhoods, fascinated by history, eager to try street food, or looking for places most visitors never discover, we'll create a day that feels personal and rewarding.",
        "Our goal isn't simply to show you the city's landmarks—it's to help you understand the people, stories, and traditions that make Mumbai one of the world's most fascinating cities. With knowledgeable local guides, genuine interactions, and thoughtfully planned experiences, you'll leave with a deeper connection to Mumbai and memories that go far beyond sightseeing.",
      ],
    },
    Delhi: {
      image: images.delhi,
      imageAlt: "India Gate in Delhi",
      title: "Delhi City Tours",
      subtitle: "Discover the stories of Delhi",
      heading: "Why choose our Delhi City Tours?",
      description: [
        "Delhi is where India's past and present come together in the most extraordinary way. Grand Mughal monuments stand beside bustling bazaars, centuries-old temples share streets with modern cafés, and every neighbourhood has its own unique character. From the chaotic charm of Old Delhi to the wide boulevards of New Delhi, every corner offers a story waiting to be discovered.",
        "At Nomad Wanderers, we believe the best way to experience Delhi is through the eyes of the people who know it best. Our carefully crafted experiences take you beyond the guidebooks, introducing you to hidden alleys, authentic local flavours, remarkable architecture, and the traditions that have shaped the city for centuries.",
        "Whether you join a shared tour or enjoy a private experience, you'll leave with a genuine understanding of Delhi—not just as a destination, but as one of the world's most captivating capitals.",
      ],
    },
  };
  const cityIntro = city
    ? cityTourContent[city] || {
      image: images[city.toLowerCase()] || images.heritage,
      imageAlt: `${city} cityscape`,
      title: `${city} City Tours`,
      subtitle: `Discover ${city}`,
      heading: `Discover ${city}`,
      description: [`Join locally led experiences that reveal the history, culture, food and everyday stories of ${city}.`],
    }
    : null;
  const festivalIntro = isFestiveCollection
    ? {
      image: diwaliFestivalHero,
      imageAlt: "Diwali diyas, rangoli and fireworks over an Indian city",
      title: "Festive Experiences",
      subtitle: "Celebrate India's living traditions",
      heading: "Why choose our Festive Tours?",
      description: [
        "India's festive celebrations showcase its incredible diversity, where every region, community, and tradition brings its own unique colours, flavours, and customs. Our festive experiences are designed to immerse you in these vibrant celebrations, offering meaningful cultural insights and authentic local interactions that go far beyond simply watching the festivities.",
        "From the dazzling lights of Diwali and the joyful colours of Holi to the devotion of Ganesh Chaturthi, Eid celebrations, Christmas, Navratri, and many other celebrations, our knowledgeable local guides help you experience each occasion with respect, understanding, and genuine local perspective. Join us to discover the traditions, stories, and spirit that make India's celebrations unforgettable.",
      ],
    }
    : null;
  const collectionIntro = cityIntro || festivalIntro;
  const categoryLead =
    isFestiveCollection
      ? "Celebrate India through locally led festive experiences, cultural traditions and memorable seasonal moments."
      : category
        ? `Explore our ${category.toLowerCase()} experiences, led by local experts and designed around memorable stories.`
        : "Browse local experiences by the stories you want to take home—from heritage streets and food trails to culture-led walks.";
  useEffect(() => {
    setLoading(true);
    const selectedMode = ["Shared", "Private"].includes(filter)
      ? filter
      : mode;
    const selectedCategory = ["All experiences", "Shared", "Private"].includes(
      filter,
    )
      ? (isFestiveCollection ? "Festival" : category)
      : filter;
    const parameters = new URLSearchParams({
      page: String(page),
      page_size: "9",
    });
    if (city) parameters.set("city", city);
    if (selectedMode) parameters.set("mode", selectedMode);
    if (search.trim()) parameters.set("search", search.trim());
    if (selectedCategory) parameters.set("category", selectedCategory);
    fetch(`${apiBaseUrl}/api/tours?${parameters}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        const apiItems = data.items.map(apiTourToUi);
        if (apiItems.length) setResults({ items: apiItems, total: data.total });
        else {
          const fallback = tours.filter((item) =>
            (!isMultiDayTour(item) || isFestiveCollection) &&
            (!city || item.city === city) &&
            matchesSelectedCategory(item, selectedCategory) &&
            (!selectedMode || getTourAvailableModes(item).includes(selectedMode)),
          );
          setResults({ items: fallback, total: fallback.length });
        }
      })
      .catch(() => {
        const fallback = tours.filter((item) =>
          (!isMultiDayTour(item) || isFestiveCollection) &&
          (!city || item.city === city) &&
          matchesSelectedCategory(item, selectedCategory) &&
          (!selectedMode || getTourAvailableModes(item).includes(selectedMode)),
        );
        setResults({ items: fallback, total: fallback.length });
      })
      .finally(() => setLoading(false));
  }, [filter, search, page, city, category, mode, tours, isFestiveCollection, matchesSelectedCategory]);
  useEffect(() => {
    setPage(1);
    setFilter("All experiences");
  }, [city, category, mode]);
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);
  const chooseFilter = (nextFilter) => {
    setFilter(nextFilter);
    setPage(1);
  };
  const openTourDetails = (tour) => {
    if (isMultiDayTour(tour)) {
      go(`/trips/${tour.id}`);
      return;
    }
    const activeMode = ["Shared", "Private"].includes(filter)
      ? filter
      : mode;
    const availableModes = getTourBookingPrices(tour).availableModes;
    const bookingMode = availableModes.includes(activeMode)
      ? activeMode
      : availableModes[0] || "";
    const bookingModeQuery = bookingMode
      ? `?booking_mode=${encodeURIComponent(bookingMode)}`
      : "";

    go(`/tours/${tour.id}${bookingModeQuery}`);
  };
  return (
    <main className="top-space">
      {collectionIntro && (
        <section className="city-tour-intro">
          <div className="city-tour-hero">
            <img src={collectionIntro.image} alt={collectionIntro.imageAlt} />
            <div className="city-tour-hero-content">
              <h1>{collectionIntro.title}</h1>
              <p>{collectionIntro.subtitle}</p>
            </div>
          </div>
          <div className="city-tour-intro-copy">
            <div className="city-tour-intro-heading">
              <Eyebrow>Discover</Eyebrow>
              <h2>{collectionIntro.heading}</h2>
            </div>
            <div className="city-tour-intro-body">
              {collectionIntro.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      )}
      <section className={`section tours-page ${collectionIntro ? "collection-intro-selected" : ""}`}>
        <Eyebrow>
          {category
            ? isFestiveCollection ? "Festive experiences" : "Seasonal experiences"
            : city
              ? `Explore ${city}`
              : "Find your kind of day"}
        </Eyebrow>
        <h1>
          {category
            ? categoryTitle
            : city
              ? `${city} Tours`
              : "Curated Experiences"}
        </h1>
        <p className="lead">
          {category
            ? categoryLead
            : city
              ? `Browse every locally led experience currently available in ${city}.`
              : "Browse local experiences by the stories you want to take home—from heritage streets and food trails to culture-led walks."}
        </p>
        <div className="tour-browser-tools">
          <label className="experience-filter-select">
            <span className="sr-only">Filter experiences</span>
            <select
              value={filter}
              onChange={(event) => chooseFilter(event.target.value)}
              aria-label="Filter experiences"
            >
              {filters.map((item) => (
                <option key={item} value={item}>
                  {item === "Festival" ? "Festive" : item}
                </option>
              ))}
            </select>
          </label>
        </div>
        {loading ? (
          <p className="lead">Loading experiences...</p>
        ) : results.items.length ? (
          <>
            <div className="tour-grid">
              {results.items.map((tour) => (
                <article
                  className={`tour-card ${tour.featured ? "featured" : ""}`}
                  key={tour.id}
                >
                  <div className="tour-image">
                    <img src={tour.image} alt="" />
                    {tour.tag && <span>{tour.tag}</span>}
                  </div>
                  <div className="tour-body">
                    <div className="tour-meta">
                      <span>{["festival", "unique"].includes(String(tour.category).trim().toLowerCase()) ? "Festive" : tour.category}</span>
                      <span>{getTourTravelStyleLabel(tour)}</span>
                    </div>
                    <h2>{tour.title}</h2>
                    <p>{tour.text}</p>
                    <div className="tour-details">
                      <span>{tour.duration}{formatTripType(tour.trip_type) && ` / ${formatTripType(tour.trip_type)}`}</span>
                      <strong>
                        <TourPrice tour={tour} />
                        <small> / person</small>
                      </strong>
                    </div>
                    <div className="highlight-list">
                      {(tour.highlights || []).map((highlight, index) => (
                        <span key={`${getTourHighlightTitle(highlight)}-${index}`}>✓ {getTourHighlightTitle(highlight)}</span>
                      ))}
                    </div>
                    <button
                      className={tour.dark ? "dark-button" : "outline-button"}
                      onClick={() => openTourDetails(tour)}
                    >
                      View this tour →
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <PublicPagination
              page={page}
              total={results.total}
              pageSize={9}
              onChange={setPage}
            />
          </>
        ) : (
          <div className="admin-empty tour-empty">
            <h2>No experiences found</h2>
            <p>
              Try another interest or search term, or let us design a journey
              around what you love.
            </p>
            <button
              className="outline-button"
              onClick={() => go("/contact?intent=custom")}
            >
              Plan Your Trip
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

function MultiDayToursPage({ go, mode = "", category = "", tours = [] }) {
  const [results, setResults] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const selectedMode = ["Shared", "Private"].includes(mode) ? mode : "";
  const selectedRegion = ["North India", "South India"].includes(category)
    ? category
    : "";
  const fallbackTours = useMemo(
    () =>
      tours.filter((item) => {
        const tourCategories = [
          item.category,
          ...(Array.isArray(item.categories) ? item.categories : []),
        ];
        return (
          isMultiDayTour(item) &&
          (!selectedMode || item.mode === selectedMode) &&
          (!selectedRegion ||
            tourCategories.some(
              (itemCategory) =>
                String(itemCategory || "").toLowerCase() ===
                selectedRegion.toLowerCase(),
            ))
        );
      }),
    [selectedMode, selectedRegion, tours],
  );
  const heroImage = images.rajasthanCamelTour;
  useEffect(() => {
    setLoading(true);
    const parameters = new URLSearchParams({
      multi_day: "true",
      page: "1",
      page_size: "100",
    });
    if (selectedMode) parameters.set("mode", selectedMode);
    if (selectedRegion) parameters.set("category", selectedRegion);
    fetch(`${apiBaseUrl}/api/tours?${parameters}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        const apiItems = data.items.map(apiTourToUi);
        if (apiItems.length) {
          setResults({ items: apiItems, total: data.total });
          return;
        }
        setResults({ items: fallbackTours, total: fallbackTours.length });
      })
      .catch(() => {
        setResults({ items: fallbackTours, total: fallbackTours.length });
      })
      .finally(() => setLoading(false));
  }, [fallbackTours, selectedMode, selectedRegion]);
  return (
    <main className="top-space multi-day-page">
      <section
        className="multi-day-hero"
        style={{ backgroundImage: `linear-gradient(180deg, rgba(0, 32, 35, .68), rgba(0, 32, 35, .42)), url(${heroImage})` }}
      >
        <div className="multi-day-hero-content">
          <Eyebrow>Longer journeys, deeper connections</Eyebrow>
          <h1>Multi-Day Tours</h1>
        </div>
      </section>
      <section className="section multi-day-intro">
        <Eyebrow>{selectedRegion || (selectedMode ? `${selectedMode} journeys` : "Travel deeper")}</Eyebrow>
        <h2>
          {selectedRegion
            ? `${selectedRegion} Multi-Day Tours`
            : selectedMode
            ? `${selectedMode} Multi-Day Tours`
            : "More time for the stories that matter"}
        </h2>
        <p className="lead">
          {selectedRegion
            ? `Explore the places, stories and local experiences that make ${selectedRegion} unforgettable.`
            : selectedMode
            ? `Travel with the ease of a ${selectedMode.toLowerCase()} group, with thoughtful pacing, local guides and room to experience each destination properly.`
            : "Take the scenic route through India with thoughtfully planned journeys, local hosts and the freedom to experience more than one destination in a day."}
        </p>
      </section>
      <section className="section multi-day-results">
        <div className="section-heading split-heading">
          <div>
            <Eyebrow>{selectedRegion || selectedMode || "North & South India"} Multi-Day Tours</Eyebrow>
            <h2>{selectedRegion ? `${selectedRegion} Tours` : selectedMode ? `${selectedMode} Tours` : "Explore by Region"}</h2>
          </div>
          <label className="experience-filter-select multi-day-filter-select">
            <span className="sr-only">Filter multi-day tours</span>
            <select
              value={selectedRegion}
              onChange={(event) =>
                go(event.target.value ? `/trips?category=${encodeURIComponent(event.target.value)}` : "/trips")
              }
            >
              <option value="">All Multi-Day Tours</option>
              <option value="North India">North India Tours</option>
              <option value="South India">South India Tours</option>
            </select>
          </label>
        </div>
        {loading ? (
          <p className="lead">Loading multi-day tours...</p>
        ) : results.items.length ? (
          <div className="tour-grid trip-grid">
            {results.items.map((tour) => (
              <article className="tour-card multi-day-tour-card" key={tour.id || tour.title}>
                <div className="tour-image">
                  <img src={tour.image || heroImage} alt="" />
                  {tour.tag && <span>{tour.tag}</span>}
                </div>
                <div className="tour-body">
                  <div className="tour-meta">
                    <span>{tour.city}</span>
                    <span>{tour.mode}</span>
                  </div>
                  <h2>{tour.title}</h2>
                  <p>{tour.text || tour.description}</p>
                  <div className="tour-details">
                    <span>{tour.duration}{formatTripType(tour.trip_type) && ` / ${formatTripType(tour.trip_type)}`}</span>
                    <strong>
                      <TourPrice tour={tour} />
                      <small> / person</small>
                    </strong>
                  </div>
                  <div className="highlight-list">
                    {(tour.highlights || []).map((highlight, index) => (
                      <span key={`${getTourHighlightTitle(highlight)}-${index}`}>✓ {getTourHighlightTitle(highlight)}</span>
                    ))}
                  </div>
                  <button
                    className="outline-button"
                    onClick={() =>
                      tour.id
                        ? go(`/trips/${tour.id}`)
                        : go(`/contact?intent=book&tour=${encodeURIComponent(tour.title)}`)
                    }
                  >
                    View tour →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="admin-empty trip-empty">
            <h2>No {selectedRegion || selectedMode || "North or South India"} Multi-Day Tours Yet</h2>
            <p>Tell us where you want to go and we will shape a longer journey around you.</p>
            <button className="outline-button" onClick={() => go("/contact?intent=custom")}>Plan Your Trip</button>
          </div>
        )}
      </section>
    </main>
  );
}

function MultiDayTourDetail({
  go,
  tourId,
  session = null,
  initialBooking = false,
}) {
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingOpen, setBookingOpen] = useState(
    initialBooking && Boolean(session?.token),
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetch(`${apiBaseUrl}/api/tours/${tourId}`, { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok)
          throw new Error(
            formatApiError(data.detail, "This tour could not be found."),
          );
        if (!isMultiDayTour(data)) throw new Error("This is not a multi-day tour.");
        return data;
      })
      .then((data) => {
        if (active) setTour(apiTourToUi(data));
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message || "Unable to load this tour.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [tourId]);

  const closeBooking = () => {
    setBookingOpen(false);
    const destination = new URL(window.location.href);
    if (destination.searchParams.has("booking")) {
      destination.searchParams.delete("booking");
      window.history.replaceState(
        {},
        "",
        `${destination.pathname}${destination.search}${destination.hash}`,
      );
    }
  };
  const openBooking = () => {
    if (!session?.token) {
      const destination = new URL(window.location.href);
      destination.searchParams.set("booking", "1");
      go(`${destination.pathname}${destination.search}${destination.hash}`);
      return;
    }
    setBookingOpen(true);
  };

  if (loading) {
    return (
      <main className="top-space multi-day-detail-state">
        <p className="lead">Loading your multi-day journey...</p>
      </main>
    );
  }
  if (error || !tour) {
    return (
      <main className="top-space multi-day-detail-state">
        <Eyebrow>Multi-day tours</Eyebrow>
        <h1>We could not open this journey</h1>
        <p className="lead">{error || "The tour is no longer available."}</p>
        <button className="outline-button" onClick={() => go("/trips")}>
          Back to multi-day tours
        </button>
      </main>
    );
  }

  const itinerary = [...(tour.itinerary || [])].sort(
    (left, right) => Number(left.day) - Number(right.day),
  );
  const galleryImages = (tour.gallery_images || []).filter(
    (image, index, imagesList) => image && imagesList.indexOf(image) === index,
  );
  const availability = tour.availability || {};
  const pricing = tour.pricing || {};
  const basePrice = Number(tour.price_value ?? tour.price) || 0;
  const priceTiers = pricing.tiers || [];
  const duration =
    tour.duration ||
    (tour.duration_days
      ? `${tour.duration_days} days${tour.duration_nights !== null && tour.duration_nights !== undefined ? ` / ${tour.duration_nights} nights` : ""}`
      : "");
  const route = [tour.start_city || tour.city, tour.end_city]
    .filter(Boolean)
    .join(" → ");
  const bookingPrices = getTourBookingPrices(tour);
  const bookingLabel =
    pricing.pricing_model === "on_request" ? "Send an enquiry" : "Book this tour";
  const detailFacts = [
    route && ["route", "Route", route],
    duration && ["calendar_month", "Duration", duration],
    tour.mode && ["groups", "Travel style", tour.mode],
    tour.physicality && ["hiking", "Physicality", tour.physicality],
    availability.min_travellers && availability.max_travellers && ["person", "Group size", `${availability.min_travellers}–${availability.max_travellers} guests`],
    tour.languages?.length > 0 && ["translate", "Languages", tour.languages.join(", ")],
  ].filter(Boolean);
  const hasInclusions =
    tour.inclusions?.length > 0 ||
    tour.inclusion_groups?.some((group) => group.items?.length > 0) ||
    tour.exclusions?.length > 0;
  const multiDaySections = [
    ["overview", "Overview"],
    itinerary.length > 0 && ["itinerary", "Itinerary"],
    hasInclusions && ["inclusions", "Inclusions"],
    (tour.pricing || tour.availability || basePrice > 0) && ["pricing", "Pricing"],
    galleryImages.length > 0 && ["gallery", "Gallery"],
    tour.faq_items?.length > 0 && ["faqs", "FAQs"],
  ].filter(Boolean);

  return (
    <main className="top-space multi-day-detail-page">
      <section className="multi-day-detail-hero">
        <img src={tour.image} alt="" />
        <div className="multi-day-detail-hero-overlay" />
        <div className="multi-day-detail-hero-content">
          <button className="multi-day-back-link" type="button" onClick={() => go("/trips")}>
            <span className="material-symbols-outlined">arrow_back</span>
            All multi-day tours
          </button>
          {tour.mode && <Eyebrow>{tour.mode} multi-day journey</Eyebrow>}
          <h1>{tour.title}</h1>
          {route && <p>{route}</p>}
        </div>
      </section>

      <nav className="multi-day-detail-nav" aria-label="Tour sections">
        {multiDaySections.map(([id, label]) => (
          <a href={`#${id}`} key={id}>{label}</a>
        ))}
      </nav>

      <section className="section multi-day-detail-layout">
        <div className="multi-day-detail-content">
          <section id="overview" className="multi-day-detail-section">
            <Eyebrow>Tour information</Eyebrow>
            {tour.description && <p className="lead multi-day-detail-description">{tour.description}</p>}
            {detailFacts.length > 0 && <div className="multi-day-detail-facts">
              {detailFacts.map(([icon, label, value]) => (
                <article key={label}>
                  <span className="material-symbols-outlined">{icon}</span>
                  <div><small>{label}</small><b>{value}</b></div>
                </article>
              ))}
            </div>}
            {(tour.destinations || []).length > 0 && (
              <div className="multi-day-route-stops">
                <h3>Your route</h3>
                <ol>
                  {tour.destinations.map((destination, index) => (
                    <li key={`${destination.city}-${index}`}>
                      <b>{destination.city}</b>
                      {destination.nights > 0 && <span>{destination.nights} {destination.nights === 1 ? "night" : "nights"}</span>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {normalizeTourHighlights(tour.highlights).length > 0 && (
              <div className="multi-day-highlights">
                <h3>Journey highlights</h3>
                <ul>{normalizeTourHighlights(tour.highlights).map((highlight, index) => <li key={`${highlight.title}-${index}`}>{highlight.title}</li>)}</ul>
              </div>
            )}
          </section>

          {itinerary.length > 0 && <section id="itinerary" className="multi-day-detail-section">
            <Eyebrow>Day by day</Eyebrow>
            <h2>Your itinerary</h2>
            <div className="multi-day-itinerary-display">
              {itinerary.map((day, index) => (
                <details key={`${day.day}-${day.title}`} open={index === 0}>
                  <summary>
                    <span>Day {day.day}</span>
                    <div><b>{day.title}</b><small>{day.location}{day.overnight_location ? ` · Overnight in ${day.overnight_location}` : ""}</small></div>
                    <span className="material-symbols-outlined">expand_more</span>
                  </summary>
                  <div className="multi-day-itinerary-body">
                    {day.summary && <p>{day.summary}</p>}
                    {day.transport?.length > 0 && <p><b>Getting around:</b> {day.transport.join(", ")}</p>}
                    {day.activities?.length > 0 && <p><b>Experiences:</b> {day.activities.join(", ")}</p>}
                    {day.included?.length > 0 && <p><b>Included today:</b> {day.included.join(", ")}</p>}
                    {day.optional?.length > 0 && <p><b>Optional:</b> {day.optional.join(", ")}</p>}
                  </div>
                </details>
              ))}
            </div>
          </section>}

          {hasInclusions && <section id="inclusions" className="multi-day-detail-section">
            <Eyebrow>What is covered</Eyebrow>
            <h2>Inclusions and exclusions</h2>
            <div className="multi-day-inclusions-display">
              {tour.inclusions?.length > 0 && <article><h3>Included</h3><ul>{tour.inclusions.map((item) => <li key={item}>{item}</li>)}</ul></article>}
              {(tour.inclusion_groups || []).filter((group) => group.items?.length > 0).map((group) => (
                <article key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>
              ))}
              {(tour.exclusions || []).length > 0 && <article className="is-exclusions"><h3>Not included</h3><ul>{tour.exclusions.map((item) => <li key={item}>{item}</li>)}</ul></article>}
            </div>
          </section>}

          {(tour.pricing || tour.availability || basePrice > 0) && <section id="pricing" className="multi-day-detail-section">
            <Eyebrow>Price & availability</Eyebrow>
            <h2>Price & availability</h2>
            <div className="multi-day-pricing-display">
              {(pricing.pricing_model === "on_request" || basePrice > 0) && <article>
                <small>{pricing.pricing_model === "on_request" ? "Price" : "From"}</small>
                <strong>{pricing.pricing_model === "on_request" ? "Price on request" : <Money amount={basePrice} />}</strong>
                {pricing.pricing_model !== "on_request" && <span>per person</span>}
              </article>}
              {availability.booking_type && <article><small>Availability</small><b>{availability.booking_type}</b>{availability.customizable && <span>Customisable for private bookings</span>}</article>}
            </div>
            {pricing.pricing_model === "per_person_by_group_size" && priceTiers.length > 0 && (
              <div className="multi-day-price-table">
                <div><b>Group size</b><b>Price per person</b></div>
                {priceTiers.map((tier) => <div key={tier.travellers}><span>{tier.travellers} {Number(tier.travellers) === 1 ? "traveller" : "travellers"}</span><strong><Money amount={tier.price_per_person} /></strong></div>)}
              </div>
            )}
          </section>}

          {galleryImages.length > 0 && <section id="gallery" className="multi-day-detail-section">
            <Eyebrow>See the journey</Eyebrow>
            <h2>Gallery</h2>
            <div className="multi-day-gallery">{galleryImages.map((image, index) => <img src={image} alt={`${tour.title}, moment ${index + 1}`} key={image} />)}</div>
          </section>}

          {tour.faq_items?.length > 0 && <section id="faqs" className="multi-day-detail-section">
            <Eyebrow>Helpful details</Eyebrow>
            <h2>Frequently asked questions</h2>
            <div className="multi-day-faqs">{tour.faq_items.map((faq, index) => <details key={`${faq.question}-${index}`}><summary>{faq.question}<span className="material-symbols-outlined">add</span></summary>{faq.answer && <p>{faq.answer}</p>}</details>)}</div>
          </section>}
        </div>

        <aside className="multi-day-booking-card">
          {tour.mode && <span>{tour.mode} journey</span>}
          {(pricing.pricing_model === "on_request" || basePrice > 0) && <h2>{pricing.pricing_model === "on_request" ? "Price on request" : <Money amount={basePrice} />}</h2>}
          {availability.booking_type && <p>{availability.booking_type}{availability.max_travellers ? ` · up to ${availability.max_travellers} guests` : ""}</p>}
          <button className="primary-button" onClick={openBooking}>{bookingLabel} →</button>
        </aside>
      </section>
      {bookingOpen && <BookingRequestModal tour={tour} session={session} prices={bookingPrices} onClose={closeBooking} />}
    </main>
  );
}

function TripsPageV2({ go, type }) {
  const [city, setCity] = useState("Mumbai");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const tripType = tripCatalog[type];
  const selectedTripType = type === "one-day" ? "Full Day Trip" : "Multi-Day Trip";
  useEffect(() => {
    setLoading(true);
    const parameters = new URLSearchParams({
      city,
      trip_type: selectedTripType,
      page: String(page),
      page_size: "6",
    });
    fetch(`${apiBaseUrl}/api/tours?${parameters}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) =>
        setResults({ items: data.items.map(apiTourToUi), total: data.total }),
      )
      .catch(() => setResults({ items: [], total: 0 }))
      .finally(() => setLoading(false));
  }, [city, selectedTripType, page]);
  const selectCity = (nextCity) => {
    setCity(nextCity);
    setPage(1);
  };
  return (
    <main className="top-space">
      <section className="section trips-page">
        <div className="section-heading">
          <Eyebrow>{tripType.eyebrow}</Eyebrow>
          <h1>{tripType.label}</h1>
          <p className="lead">{tripType.intro}</p>
        </div>
        <div className="trip-city-tabs" aria-label="Choose a city">
          <span>Choose a city</span>
          {["Mumbai", "Delhi"].map((item) => (
            <button
              key={item}
              className={city === item ? "selected" : ""}
              onClick={() => selectCity(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="trip-results-heading">
          <div>
            <Eyebrow>Explore {city}</Eyebrow>
            <h2>
              {city} {type === "one-day" ? "in a day" : "over a week"}
            </h2>
          </div>
          <p>
            {type === "one-day"
              ? "Choose a complete city experience, led by a local who knows where the best stories are hiding."
              : "Each journey can be tailored around your pace, preferred stays and the experiences that matter most to you."}
          </p>
        </div>
        {loading ? (
          <p className="lead">Loading trips...</p>
        ) : results.items.length ? (
          <>
            <div className="tour-grid trip-grid">
              {results.items.map((tour) => (
                <article className="tour-card" key={tour.id}>
                  <div className="tour-image">
                    <img src={tour.image} alt="" />
                  </div>
                  <div className="tour-body">
                    <div className="tour-meta">
                      <span>{tour.city}</span>
                      <span>{tour.mode}</span>
                    </div>
                    <h2>{tour.title}</h2>
                    <p>{tour.text}</p>
                    <div className="tour-details">
                      <span>{tour.duration}{formatTripType(tour.trip_type) && ` / ${formatTripType(tour.trip_type)}`}</span>
                      <strong>
                        {tour.price}
                        <small> / person</small>
                      </strong>
                    </div>
                    <div className="highlight-list">
                  {tour.highlights.map((highlight, index) => (
                    <span key={`${getTourHighlightTitle(highlight)}-${index}`}>✓ {getTourHighlightTitle(highlight)}</span>
                      ))}
                    </div>
                    <button
                      className="outline-button"
                      onClick={() =>
                        go(
                          `/contact?intent=book&tour=${encodeURIComponent(tour.title)}`,
                        )
                      }
                    >
                      Book this tour →
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <PublicPagination
              page={page}
              total={results.total}
              pageSize={6}
              onChange={setPage}
            />
          </>
        ) : (
          <div className="admin-empty trip-empty">
            <h2>
              No {selectedTripType.toLowerCase()} tours in {city} yet
            </h2>
            <p>
              Choose another city or let us design a journey around your dates.
            </p>
            <button
              className="outline-button"
              onClick={() => go("/contact?intent=custom")}
            >
              Plan Your Trip
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

const tripCatalog = {
  "one-day": {
    label: "One-day trips",
    eyebrow: "Make a day of it",
    intro:
      "Unhurried, locally led days built around the stories, flavours and neighbourhoods that make each city unforgettable.",
    Mumbai: [
      {
        title: "Mumbai City Essentials",
        description:
          "A complete introduction to Mumbai, from the Gateway of India and Colaba to Marine Drive and the historic Fort district.",
        image: images.city,
        duration: "8 hours",
        price: "₹3,200",
        highlights: ["Gateway of India", "Marine Drive", "Local lunch"],
      },
      {
        title: "South Mumbai Heritage Walk",
        description:
          "Trace the architecture, trading stories and hidden lanes of one of Mumbai’s most evocative districts.",
        image: images.heritage,
        duration: "6 hours",
        price: "₹2,600",
        highlights: ["Kala Ghoda", "Colonial architecture", "Local chai"],
      },
      {
        title: "Mumbai Street Food Trail",
        description:
          "Taste your way through neighbourhood favourites, family-run stalls and the city’s best-loved snacks.",
        image: images.food,
        duration: "5 hours",
        price: "₹2,400",
        highlights: ["Market tasting", "Regional flavours", "Small groups"],
      },
    ],
    Delhi: [
      {
        title: "Old and New Delhi Essentials",
        description:
          "See Delhi’s contrasting worlds in one rich day, from Jama Masjid and Chandni Chowk to India Gate and Lutyens Delhi.",
        image: images.delhi,
        duration: "8 hours",
        price: "₹3,400",
        highlights: ["Old Delhi", "India Gate", "Private transport"],
      },
      {
        title: "Old Delhi Food and Heritage",
        description:
          "Wander the lanes of Shahjahanabad with a local guide, stopping for stories, street food and centuries-old landmarks.",
        image: images.market,
        duration: "6 hours",
        price: "₹2,700",
        highlights: ["Chandni Chowk", "Jama Masjid", "Food tastings"],
      },
      {
        title: "Mehrauli Monuments Walk",
        description:
          "Explore the leafy archaeological park and the layered history around Qutub Minar at a relaxed pace.",
        image: images.raj,
        duration: "5 hours",
        price: "₹2,500",
        highlights: ["Qutub Minar", "Mehrauli park", "Expert guide"],
      },
    ],
  },
  weekly: {
    label: "Weekly trips",
    eyebrow: "Settle in and explore",
    intro:
      "Seven-day journeys that leave room for landmark moments, local encounters and the pleasure of travelling without rushing.",
    Mumbai: [
      {
        title: "Mumbai and the Konkan Coast",
        description:
          "A seven-day route from Mumbai’s lively neighbourhoods to the quiet beaches, forts and coastal kitchens of the Konkan.",
        image: images.mumbai,
        duration: "7 days",
        price: "₹32,500",
        highlights: ["Mumbai highlights", "Coastal stays", "Konkan cuisine"],
      },
      {
        title: "Mumbai, Nashik and the Western Ghats",
        description:
          "Pair the energy of Mumbai with vineyard landscapes, temple towns and gentle walks through the Western Ghats.",
        image: images.bicycle,
        duration: "7 days",
        price: "₹35,000",
        highlights: ["Mumbai city", "Nashik vineyards", "Hill landscapes"],
      },
    ],
    Delhi: [
      {
        title: "Delhi and the Golden Triangle",
        description:
          "A considered week through Delhi, Agra and Jaipur, balancing iconic monuments with local markets and relaxed evenings.",
        image: images.delhi,
        duration: "7 days",
        price: "₹39,500",
        highlights: ["Delhi heritage", "Agra and the Taj", "Jaipur markets"],
      },
      {
        title: "Delhi, Agra and Rajasthan Stories",
        description:
          "Travel from the capital to Agra and Rajasthan for palaces, craft traditions, regional cuisine and memorable stays.",
        image: images.gateway,
        duration: "7 days",
        price: "₹42,000",
        highlights: ["Old Delhi", "Agra", "Rajasthan culture"],
      },
    ],
  },
};

function TripsPage({ go, type }) {
  const [city, setCity] = useState("Mumbai");
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const tripType = tripCatalog[type];
  const selectedTripType = type === "one-day" ? "Full Day Trip" : "Multi-Day Trip";
  const selectCity = (nextCity) => setCity(nextCity);
  useEffect(() => {
    setLoading(true);
    const search = new URLSearchParams({ city, trip_type: selectedTripType });
    fetch(`${apiBaseUrl}/api/tours?${search}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        setTrips(
          data.map((tour) => ({
            ...tour,
            image: tour.image_url,
            price: new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(tour.price),
          })),
        );
      })
      .catch(() => setTrips([]))
      .finally(() => setLoading(false));
  }, [city, selectedTripType]);
  return (
    <main className="top-space">
      <section className="section trips-page">
        <div className="section-heading">
          <Eyebrow>{tripType.eyebrow}</Eyebrow>
          <h1>{tripType.label}</h1>
          <p className="lead">{tripType.intro}</p>
        </div>
        <div className="trip-city-tabs" aria-label="Choose a city">
          <span>Choose a city</span>
          {["Mumbai", "Delhi"].map((item) => (
            <button
              key={item}
              className={city === item ? "selected" : ""}
              onClick={() => selectCity(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="trip-results-heading">
          <div>
            <Eyebrow>Explore {city}</Eyebrow>
            <h2>
              {city} {type === "one-day" ? "in a day" : "over a week"}
            </h2>
          </div>
          <p>
            {type === "one-day"
              ? "Choose a complete city experience, led by a local who knows where the best stories are hiding."
              : "Each journey can be tailored around your pace, preferred stays and the experiences that matter most to you."}
          </p>
        </div>
        <div className="tour-grid trip-grid">
          {trips.map((trip) => (
            <article className="tour-card" key={trip.title}>
              <div className="tour-image">
                <img src={trip.image} alt="" />
              </div>
              <div className="tour-body">
                <div className="tour-meta">
                  <span>⌖ {city}</span>
                  <span>{type === "one-day" ? "One day" : "Weekly trip"}</span>
                </div>
                <h2>{trip.title}</h2>
                <p>{trip.description}</p>
                <div className="tour-details">
                  <span>◷ {trip.duration}{formatTripType(trip.trip_type) && ` / ${formatTripType(trip.trip_type)}`}</span>
                  <strong>
                    {trip.price}
                    <small> / person</small>
                  </strong>
                </div>
                <div className="highlight-list">
                  {trip.highlights.map((highlight) => (
                    <span key={highlight}>✓ {highlight}</span>
                  ))}
                </div>
                <button
                  className="outline-button"
                  onClick={() =>
                    go(
                      `/contact?intent=book&tour=${encodeURIComponent(trip.title)}`,
                    )
                  }
                >
                  Book this tour →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function AdminLogin({ onAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to authenticate."));
      onAuthenticated({ token: body.access_token });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <main className="top-space">
      <section className="section contact-grid">
        <div>
          <Eyebrow>Private management</Eyebrow>
          <h1>Admin Sign In</h1>
          <p className="lead">
            Sign in to manage the public tours collection. This page is not
            shown in the site navigation.
          </p>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Welcome back</h2>
          <label>
            Username
            <input
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          <button
            className="primary-button"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Signing in…" : "Sign in →"}
          </button>
          {status && <p>{status}</p>}
        </form>
      </section>
    </main>
  );
}

function AdminHome({ session, onTourSaved, onTourDeleted }) {
  const [tours, setTours] = useState([]);
  const [screen, setScreen] = useState("list");
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedTourIds, setSelectedTourIds] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const headers = { Authorization: `Bearer ${session.token}` };
  const loadTours = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours`, {
        headers,
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to load tours."));
      setTours(body);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadTours();
  }, []);
  const removeTour = async (tour) => {
    if (!window.confirm(`Delete “${tour.title}”? This cannot be undone.`))
      return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours/${tour.id}`, {
        method: "DELETE",
        headers,
      });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(formatApiError(body.detail, "Unable to delete the tour."));
      }
      setTours((current) => current.filter((item) => item.id !== tour.id));
      setSelectedTourIds((current) => current.filter((id) => id !== tour.id));
      onTourDeleted(tour.id);
    } catch (error) {
      setStatus(error.message);
    }
  };
  const toggleTourSelection = (tourId) => {
    setSelectedTourIds((current) =>
      current.includes(tourId)
        ? current.filter((id) => id !== tourId)
        : [...current, tourId],
    );
  };
  const toggleAllVisibleTours = () => {
    const visibleIds = pageRecords.map((tour) => tour.id);
    const allSelected = visibleIds.every((id) => selectedTourIds.includes(id));
    setSelectedTourIds((current) =>
      allSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  };
  const removeSelectedTours = async () => {
    if (!selectedTourIds.length) return;
    if (!window.confirm(`Permanently delete ${selectedTourIds.length} selected tour(s)? This cannot be undone.`)) return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours`, {
        method: "DELETE",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ tour_ids: selectedTourIds }),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to delete selected tours."),
        );
      setTours((current) => current.filter((tour) => !selectedTourIds.includes(tour.id)));
      selectedTourIds.forEach(onTourDeleted);
      setStatus(`${body.deleted} tour(s) permanently deleted.`);
      setSelectedTourIds([]);
    } catch (error) {
      setStatus(error.message);
    }
  };
  const saved = (tour) => {
    setTours((current) => [
      tour,
      ...current.filter((item) => item.id !== tour.id),
    ]);
    onTourSaved(tour);
    setScreen("list");
    setSelectedTour(null);
  };
  if (screen !== "list")
    return (
      screen === "create-multi-day" || isMultiDayTour(selectedTour) ? (
        <MultiDayTourEditor
          tour={selectedTour}
          session={session}
          onCancel={() => {
            setScreen("list");
            setSelectedTour(null);
          }}
          onSaved={saved}
        />
      ) : (
        <TourEditorV2
          tour={selectedTour}
          session={session}
          onCancel={() => {
            setScreen("list");
            setSelectedTour(null);
          }}
          onSaved={saved}
        />
      )
    );
  return (
    <main className="top-space">
      <section className="section admin-dashboard">
        <div className="admin-heading">
          <div>
            <Eyebrow>Private management</Eyebrow>
            <h1>Tour Dashboard</h1>
            <p className="lead">
              Add, edit, publish, or remove your experiences.
            </p>
          </div>
          <button
            className="primary-button"
            onClick={() => setScreen("create")}
          >
            Add a tour <span>→</span>
          </button>
        </div>
        {status && <p className="admin-status">{status}</p>}
        {loading ? (
          <p className="lead">Loading tours…</p>
        ) : tours.length === 0 ? (
          <div className="admin-empty">
            <h2>No tours yet</h2>
            <p>Add your first tour to make it available on the website.</p>
            <button
              className="outline-button"
              onClick={() => setScreen("create")}
            >
              Add your first tour
            </button>
          </div>
        ) : (
          <div className="admin-tour-grid">
            {tours.map((tour) => (
              <article className="admin-tour-card" key={tour.id}>
                <img src={tour.image_url} alt="" />
                <div className="admin-card-copy">
                  <div>
                    <span>{tour.published ? "Published" : "Draft"}</span>
                    <span>{tour.mode}</span>
                  </div>
                  <h2>{tour.title}</h2>
                  <p>
                    {tour.city} · {tour.duration} · ₹
                    {Number(tour.price).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="admin-card-actions">
                  <button
                    onClick={() => {
                      setSelectedTour(tour);
                      setScreen("edit");
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => removeTour(tour)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function TourEditor({ tour, session, onCancel, onSaved }) {
  const [form, setForm] = useState(() => ({
    title: tour?.title || "",
    description: tour?.description || "",
    image_url: tour?.image_url || "",
    city: tour?.city || "Mumbai",
    mode: ["Shared", "Private"].includes(tour?.mode) ? tour.mode : "Shared",
    category: tour?.category || "",
    duration: tour?.duration || "",
    price: tour?.price || "",
    highlights: (tour?.highlights || []).join(", "),
    tag: tour?.tag || "",
    featured: tour?.featured || false,
    dark: tour?.dark || false,
    published: tour?.published ?? true,
  }));
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus("");
    const payload = {
      ...form,
      price: Number(form.price),
      highlights: form.highlights
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };
    try {
      const url = tour
        ? `${apiBaseUrl}/api/admin/tours/${tour.id}`
        : `${apiBaseUrl}/api/admin/tours`;
      const response = await fetch(url, {
        method: tour ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to save the tour."));
      onSaved(body);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <main className="top-space">
      <section className="section admin-editor">
        <div className="admin-heading">
          <div>
            <Eyebrow>Private management</Eyebrow>
            <h1>{tour ? "Edit Tour" : "Add a Tour"}</h1>
          </div>
          <button className="text-button" onClick={onCancel}>
            ← Back to dashboard
          </button>
        </div>
        <form className="contact-form admin-form" onSubmit={submit}>
          <label>
            Tour title
            <input
              required
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
            />
          </label>
          <label>
            Description
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
            />
          </label>
          <label>
            Image URL
            <input
              required
              type="url"
              value={form.image_url}
              onChange={(event) => update("image_url", event.target.value)}
              placeholder="https://..."
            />
          </label>
          <label>
            City
            <input
              required
              value={form.city}
              onChange={(event) => update("city", event.target.value)}
            />
          </label>
          <label>
            Format
            <select
              value={form.mode}
              onChange={(event) => update("mode", event.target.value)}
            >
              <option>Shared</option>
              <option>Private</option>
              <option>Multi-day</option>
            </select>
          </label>
          <label>
            Category
            <input
              required
              value={form.category}
              onChange={(event) => update("category", event.target.value)}
            />
          </label>
          <label>
            Duration
            <input
              required
              value={form.duration}
              onChange={(event) => update("duration", event.target.value)}
              placeholder="3 hours"
            />
          </label>
          <label>
            Price per person (₹)
            <input
              required
              type="number"
              min="1"
              step="1"
              value={form.price}
              onChange={(event) => update("price", event.target.value)}
            />
          </label>
          <label>
            Highlights <small>(comma-separated)</small>
            <input
              value={form.highlights}
              onChange={(event) => update("highlights", event.target.value)}
            />
          </label>
          <label>
            Inclusions <small>(comma-separated)</small>
            <input
              value={form.inclusions}
              onChange={(event) => update("inclusions", event.target.value)}
            />
          </label>
          <label>
            Gallery images <small>(upload JPG, JPEG, or PNG files)</small>
            <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" multiple onChange={(event) => setGalleryFiles((current) => appendUniqueGalleryFiles(current, event.target.files))} />
            <small>{galleryFiles.length ? `${galleryFiles.length} image(s) ready to upload.` : tour?.gallery_images?.length ? `${tour.gallery_images.length} saved image(s). Choose files to replace them.` : "Choose one or more images."}</small>
          </label>
          <label>
            Traveller experience video <small>(upload MP4, WebM, or MOV; maximum 100 MB)</small>
            <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(event) => setVideoFile(event.target.files?.[0] || null)} />
            <small>{videoFile ? videoFile.name : tour?.traveller_video_url ? "A video is already saved. Choose a file to replace it." : "Choose one traveller experience video."}</small>
          </label>
          <label>
            Meeting details
            <textarea rows="3" value={form.meeting_details} onChange={(event) => update("meeting_details", event.target.value)} placeholder="Meeting point, start time and end point..." />
          </label>
          <label>
            Private-tour price (INR) <small>(optional)</small>
            <input type="number" min="1" step="1" value={form.private_price} onChange={(event) => update("private_price", event.target.value)} />
          </label>
          <label>
            FAQs <small>(JSON array: [{'{'}"question":"...","answer":"..."{'}'}])</small>
            <textarea rows="5" value={form.faq_items} onChange={(event) => update("faq_items", event.target.value)} />
          </label>
          <label>
            Reviews <small>(JSON array: [{'{'}"name":"...","review":"..."{'}'}])</small>
            <textarea rows="5" value={form.review_items} onChange={(event) => update("review_items", event.target.value)} />
          </label>
          <label>
            Badge <small>(optional)</small>
            <input
              value={form.tag}
              onChange={(event) => update("tag", event.target.value)}
            />
          </label>
          <div className="admin-tour-toggles">
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => update("featured", event.target.checked)}
              />
              <span>Feature this tour</span>
            </label>
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.dark}
                onChange={(event) => update("dark", event.target.checked)}
              />
              <span>Use dark booking button</span>
            </label>
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) => update("published", event.target.checked)}
              />
              <span>Publish immediately</span>
            </label>
          </div>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving…" : tour ? "Update Tour →" : "Save Tour →"}
          </button>
          {status && <p>{status}</p>}
        </form>
      </section>
    </main>
  );
}

function Admin({ go, onTourCreated, session }) {
  const [username] = useState("admin");
  const [password, setPassword] = useState("authenticated");
  const [authenticated, setAuthenticated] = useState(true);
  const adminKey = password;
  const setAdminKey = setPassword;
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image_url: "",
    city: "Mumbai",
    mode: "Shared",
    category: "",
    duration: "",
    price: "",
    highlights: "",
    tag: "",
    featured: false,
    published: true,
  });
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setStatus("");
    setSaving(true);
    if (!authenticated) {
      try {
        const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        const body = await response.json();
        if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to authenticate."));
        setAuthenticated(true);
        setStatus("Authenticated. You can now save the tour.");
      } catch (error) {
        setStatus(error.message);
      } finally {
        setSaving(false);
      }
      return;
    }
    const payload = {
      ...form,
      price: Number(form.price),
      highlights: form.highlights
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to save the tour."));
      onTourCreated(body);
      setForm({
        title: "",
        description: "",
        image_url: "",
        city: "Mumbai",
        mode: "Shared",
        category: "",
        duration: "",
        price: "",
        highlights: "",
        tag: "",
        featured: false,
        published: true,
      });
      setStatus("Tour saved. It is now available on the tours page.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <main className="top-space">
      <section className="section contact-grid">
        <div>
          <Eyebrow>Private management</Eyebrow>
          <h1>Add a Tour</h1>
          <p className="lead">
            Create a new experience for the public tours collection. This page
            is deliberately accessible only by its direct URL and is not linked
            in the site navigation.
          </p>
          <button className="text-button" onClick={() => go("/tours")}>
            ← View public tours
          </button>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Tour details</h2>
          <label>
            Admin key
            <input
              required
              type="password"
              value={adminKey}
              onChange={(event) => setAdminKey(event.target.value)}
              placeholder="Your admin key"
              autoComplete="current-password"
            />
          </label>
          <label>
            Tour title
            <input
              required
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              placeholder="e.g. Old Delhi Food Walk"
            />
          </label>
          <label>
            Description
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              placeholder="What guests will experience..."
            />
          </label>
          <label>
            Image URL
            <input
              required
              type="url"
              value={form.image_url}
              onChange={(event) => update("image_url", event.target.value)}
              placeholder="https://..."
            />
          </label>
          <label>
            City
            <input
              required
              value={form.city}
              onChange={(event) => update("city", event.target.value)}
            />
          </label>
          <label>
            Format
            <select
              value={form.mode}
              onChange={(event) => update("mode", event.target.value)}
            >
              <option>Shared</option>
              <option>Private</option>
              <option>Multi-day</option>
            </select>
          </label>
          <label>
            Category
            <input
              required
              value={form.category}
              onChange={(event) => update("category", event.target.value)}
              placeholder="Food, Heritage, Walking..."
            />
          </label>
          <label>
            Duration
            <input
              required
              value={form.duration}
              onChange={(event) => update("duration", event.target.value)}
              placeholder="3 hours"
            />
          </label>
          <label>
            Price per person (₹)
            <input
              required
              type="number"
              min="1"
              step="1"
              value={form.price}
              onChange={(event) => update("price", event.target.value)}
            />
          </label>
          <label>
            Highlights <small>(comma-separated)</small>
            <input
              value={form.highlights}
              onChange={(event) => update("highlights", event.target.value)}
              placeholder="Local guide, Tastings, Small group"
            />
          </label>
          <label>
            Badge <small>(optional)</small>
            <input
              value={form.tag}
              onChange={(event) => update("tag", event.target.value)}
              placeholder="TOP RATED"
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => update("featured", event.target.checked)}
            />{" "}
            Feature this tour
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(event) => update("published", event.target.checked)}
            />{" "}
            Publish immediately
          </label>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save Tour →"}
          </button>
          {status && (
            <p className={status.startsWith("Tour saved") ? "success" : ""}>
              {status}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

function TourDetail({
  go,
  session = null,
  initialBooking = false,
  tourId = null,
  city = "Mumbai",
  category = "Community",
}) {
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recommendedTours, setRecommendedTours] = useState([]);
  const [bookingOpen, setBookingOpen] = useState(
    initialBooking && Boolean(session?.token),
  );
  const [durationOptionId, setDurationOptionId] = useState(() =>
    new URLSearchParams(window.location.search).get("duration_option_id"),
  );
  const [bookingMode, setBookingMode] = useState(() =>
    new URLSearchParams(window.location.search).get("booking_mode") || "Shared",
  );

  useEffect(() => {
    let active = true;
    const search = new URLSearchParams({ page: "1", page_size: "1" });
    if (city) search.set("city", city);
    if (category) search.set("category", category);
    const endpoint = tourId
      ? `${apiBaseUrl}/api/tours/${tourId}`
      : `${apiBaseUrl}/api/tours?${search}`;
    setLoading(true);
    setError("");
    fetch(endpoint, { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json().catch(() => ({}));
        if (!response.ok)
          throw new Error(
            formatApiError(body.detail, "This tour could not be found."),
          );
        const record = tourId ? body : body.items?.[0];
        if (!record) throw new Error("This tour could not be found.");
        if (isMultiDayTour(record)) throw new Error("This tour belongs in multi-day tours.");
        return record;
      })
      .then((record) => {
        if (active) setTour(apiTourToUi(record));
      })
      .catch((fetchError) => {
        if (active) setError(fetchError.message || "Unable to load this tour.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [tourId, city, category]);

  useEffect(() => {
    if (!tour?.city) return undefined;
    let active = true;
    const search = new URLSearchParams({
      page: "1",
      page_size: "100",
      city: tour.city,
      category: tour.category || "",
    });
    fetch(`${apiBaseUrl}/api/tours?${search}`, { cache: "no-store" })
      .then((response) => response.json())
      .then((body) => {
        if (!active) return;
        const items = Array.isArray(body.items) ? body.items : [];
        setRecommendedTours(
          items
            .filter((item) => (
              item.id !== tour.id &&
              !isMultiDayTour(item) &&
              String(item.city || "").trim().toLowerCase() === String(tour.city || "").trim().toLowerCase() &&
              String(item.category || "").trim().toLowerCase() === String(tour.category || "").trim().toLowerCase()
            ))
            .slice(0, 3)
            .map(apiTourToUi),
        );
      })
      .catch(() => {
        if (active) setRecommendedTours([]);
      });
    return () => {
      active = false;
    };
  }, [tour]);

  const durationOptions = getTourDurationOptions(tour);
  const durationOptionIdsKey = durationOptions.map((option) => option.id).join(",");
  useEffect(() => {
    if (!tour) return;
    const optionIds = durationOptionIdsKey
      ? durationOptionIdsKey.split(",")
      : [];
    if (!optionIds.includes(durationOptionId)) {
      setDurationOptionId(optionIds[0] || "default");
    }
  }, [durationOptionId, durationOptionIdsKey, tour]);

  const bookingPrices = getTourBookingPrices(tour, durationOptionId);
  const availableBookingModes = bookingPrices.availableModes;
  const availableBookingModesKey = availableBookingModes.join(",");
  const cardBookingModes = [...new Set(durationOptions.flatMap((option) =>
    getTourBookingPrices(tour, option.id).availableModes,
  ))];
  const selectedBookingMode = availableBookingModes.includes(bookingMode)
    ? bookingMode
    : availableBookingModes[0] || "Shared";
  const selectCardBookingMode = (mode) => {
    const matchingDuration = durationOptions.find((option) =>
      getTourBookingPrices(tour, option.id).availableModes.includes(mode),
    );
    if (matchingDuration) setDurationOptionId(matchingDuration.id);
    setBookingMode(mode);
  };

  useEffect(() => {
    if (!tour) return;
    const modes = availableBookingModesKey
      ? availableBookingModesKey.split(",")
      : ["Shared"];
    setBookingMode((currentMode) =>
      modes.includes(currentMode) ? currentMode : modes[0],
    );
  }, [availableBookingModesKey, tour]);

  const closeBooking = () => {
    setBookingOpen(false);
    const destination = new URL(window.location.href);
    if (
      destination.searchParams.has("booking") ||
      destination.searchParams.has("booking_mode")
    ) {
      destination.searchParams.delete("booking");
      destination.searchParams.delete("booking_mode");
      destination.searchParams.delete("duration_option_id");
      window.history.replaceState(
        {},
        "",
        `${destination.pathname}${destination.search}${destination.hash}`,
      );
    }
  };
  const openBooking = () => {
    if (!session?.token) {
      const destination = new URL(window.location.href);
      destination.searchParams.set("booking", "1");
      if (durationOptionId) {
        destination.searchParams.set("duration_option_id", durationOptionId);
      }
      destination.searchParams.set("booking_mode", selectedBookingMode);
      go(`${destination.pathname}${destination.search}${destination.hash}`);
      return;
    }
    setBookingOpen(true);
  };

  if (loading) {
    return <main className="top-space tour-detail-state"><p className="lead">Loading tour...</p></main>;
  }
  if (error || !tour) {
    return (
      <main className="top-space tour-detail-state">
        <h1>We could not open this tour</h1>
        <p className="lead">{error || "The tour is no longer available."}</p>
        <button className="outline-button" onClick={() => go("/tours")}>Back to tours</button>
      </main>
    );
  }

  const galleryImages = (tour.gallery_images || []).filter(
    (image, index, imagesList) => image && imagesList.indexOf(image) === index,
  );
  const inclusionOptions = tour.pricing?.inclusion_options || [];
  const inclusionModes = tour.pricing?.inclusion_modes || tour.inclusion_modes || ["Shared", "Private"];
  const getInclusionsForMode = (mode) => (
    inclusionOptions.length
      ? inclusionOptions
        .filter((item) => (item.modes || ["Shared", "Private"]).includes(mode))
        .map((item) => item.text)
        .filter(Boolean)
      : inclusionModes.includes(mode)
        ? (tour.inclusions || []).filter(Boolean)
        : []
  );
  const inclusions = getInclusionsForMode(selectedBookingMode);
  const meetingDetailOptions = (tour.pricing?.meeting_detail_options || tour.meeting_detail_options || []).filter((item) => (item.modes || ["Shared", "Private"]).includes(selectedBookingMode));
  const selectedMeetingDetails = meetingDetailOptions.length ? meetingDetailOptions.map((item) => item.text).filter(Boolean).join("\n\n") : tour.meeting_details;
  const descriptionParagraphs = splitTourDescription(tour.description);
  const reviews = (tour.review_items || [])
    .map((item, index) => ({
      id: item?.id || `${item?.name || item?.author || "review"}-${index}`,
      name: item?.name || item?.author || "",
      rating: Math.min(5, Math.max(1, Number(item?.rating) || 5)),
      review_heading: item?.review_heading || "",
      review: item?.review_point || item?.review || item?.text || "",
      guide_rating: Math.min(5, Math.max(1, Number(item?.guide_rating) || 5)),
      meeting_or_pickup_rating: Math.min(5, Math.max(1, Number(item?.meeting_or_pickup_rating) || 5)),
      value_for_money_rating: Math.min(5, Math.max(1, Number(item?.value_for_money_rating) || 5)),
      date: item?.date || "",
      source: item?.source || "",
      link: item?.link || "",
    }))
    .filter((item) => item.name || item.review);
  const faqs = (tour.faq_items || []).filter(
    (item) => item?.question || item?.answer,
  );
  const highlights = normalizeTourHighlights(tour.highlights);
  const selectedDurationOption = getTourDurationOption(tour, durationOptionId);
  const bookingModeLabel = getTourTravelStyleLabel(tour, durationOptionId);
  const sharedPrice = bookingPrices.shared;
  const privatePrice = bookingPrices.private;
  const selectedBookingPrice = getTourVariantPrice(bookingPrices, selectedBookingMode);
  const selectedBookingTierCount = getTourVariantTiers(bookingPrices, selectedBookingMode).length;
  const comparesDurationVariants = cardBookingModes.some((mode) => ["Half Day", "Full Day"].includes(mode));
  const priceComparisonModes = comparesDurationVariants ? cardBookingModes : [selectedBookingMode];
  const groupPriceTables = priceComparisonModes.map((mode) => ({
    label: `${mode} tour`,
    tiers: getTourVariantTiers(bookingPrices, mode),
  })).filter((table) => table.tiers.length > 0);
  const hasMultipleDurations = durationOptions.length > 1;
  const pricingByDuration = durationOptions.map((option) => ({
    option,
    prices: getTourBookingPrices(tour, option.id),
  }));
  const durationPriceRows = priceComparisonModes.flatMap((mode) =>
    pricingByDuration.map(({ option, prices }) => {
      const tiers = getTourVariantTiers(prices, mode);
      const value = getTourVariantPrice(prices, mode);
      if (!prices.availableModes.includes(mode) || value <= 0) return null;
      return {
        key: `${option.id}-${mode.toLowerCase()}`,
        duration: option.duration,
        label: option.duration,
        mode,
        value,
        from: tiers.length > 0,
        tiers,
      };
    }).filter(Boolean),
  );
  const durationGroupPriceTables = durationPriceRows
    .filter((row) => row.tiers.length > 0)
    .map((row) => ({
      key: `${row.key}-prices`,
      duration: row.duration,
      label: `${row.mode} tour`,
      tiers: row.tiers,
    }));
  const pricedGroupSizes = groupPriceTables.flatMap((table) =>
    table.tiers.map((tier) => Number(tier.travellers)),
  );
  const capacityOptions = tour.pricing?.capacity_options || [];
  const selectedCapacity = capacityOptions.find((item) => (item.modes || ["Shared", "Private"]).includes(selectedBookingMode));
  const availabilityOptions = tour.pricing?.availability_options?.length
    ? tour.pricing.availability_options
    : [{
      schedule_type: tour.schedule_type,
      departure_date: tour.departure_date,
      modes: ["Shared", "Private"],
    }];
  const selectedAvailabilityOptions = availabilityOptions.filter((item) =>
    (item.modes || ["Shared", "Private"]).includes(selectedBookingMode),
  );
  const hasDailyAvailability = selectedAvailabilityOptions.some((item) =>
    String(item.schedule_type || "").toLowerCase() === "daily",
  );
  const specificAvailabilityDates = [...new Set(
    selectedAvailabilityOptions
      .filter((item) => String(item.schedule_type || "").toLowerCase() === "specific date")
      .map((item) => item.departure_date)
      .filter(Boolean),
  )].sort();
  const formatAvailabilityDate = (date) => new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "long", year: "numeric" },
  );
  const groupSizeLimit =
    Number(selectedCapacity?.value) || Math.max(0, ...pricedGroupSizes) || Number(tour.capacity) || 6;
  const hasPrivateTourOption = availableBookingModes.includes("Private");
  const priceRows = hasMultipleDurations
    ? durationPriceRows
    : priceComparisonModes.map((mode) => {
      const value = getTourVariantPrice(bookingPrices, mode);
      return value > 0 ? { label: `${mode} tour`, value } : null;
    }).filter(Boolean);
  const displayedGroupPriceTables = hasMultipleDurations
    ? durationGroupPriceTables
    : groupPriceTables;
  const hasBothBookingModes =
    cardBookingModes.includes("Shared") &&
    cardBookingModes.includes("Private") &&
    !cardBookingModes.some((mode) => ["Half Day", "Full Day"].includes(mode));
  const modeComparisonDetails = hasBothBookingModes
    ? ["Shared", "Private"].map((mode) => {
      const modePrices = bookingPrices.availableModes.includes(mode)
        ? bookingPrices
        : durationOptions
          .map((option) => getTourBookingPrices(tour, option.id))
          .find((prices) => prices.availableModes.includes(mode)) || bookingPrices;
      const tiers = mode === "Shared"
        ? modePrices.sharedTiers
        : modePrices.privateTiers;
      const price = mode === "Shared" ? modePrices.shared : modePrices.private;
      return {
        mode,
        icon: mode === "Shared" ? "groups" : "lock",
        heading: mode === "Shared" ? "Explore together" : "Your tour, your pace",
        description: mode === "Shared"
          ? "Join a small group of curious travellers for a sociable, locally led experience."
          : "Enjoy a tour reserved for your group, with a flexible pace and personal attention.",
        price,
        tiers,
        inclusions: getInclusionsForMode(mode),
      };
    })
    : [];
  const hasPriceAndInclusions = hasBothBookingModes
    ? modeComparisonDetails.some((item) => item.price > 0 || item.tiers.length || item.inclusions.length) || tour.inclusion_groups?.length
    : priceRows.length || inclusions.length || tour.inclusion_groups?.length;
  const legacyMeetingLocation = {
    start_meeting_point: tour.start_meeting_point || "",
    start_meeting_map_url: tour.start_meeting_map_url || "",
    end_meeting_point: tour.end_meeting_point || "",
    end_meeting_map_url: tour.end_meeting_map_url || "",
  };
  const storedMeetingLocations = (Array.isArray(tour.meeting_locations)
    ? tour.meeting_locations
    : [])
    .filter((location) => location && typeof location === "object")
    .filter((location) => (location.modes || ["Shared", "Private"]).includes(selectedBookingMode))
    .filter((location) => (
      location.start_meeting_point ||
      location.start_meeting_map_url ||
      location.end_meeting_point ||
      location.end_meeting_map_url
    ));
  const meetingLocations = storedMeetingLocations.length
    ? storedMeetingLocations
    : Object.values(legacyMeetingLocation).some(Boolean)
      ? [legacyMeetingLocation]
      : [];
  const primaryMeetingLocation = meetingLocations[0] || legacyMeetingLocation;
  const startMapUrl = getGoogleMapsUrl(
    primaryMeetingLocation.start_meeting_map_url,
    primaryMeetingLocation.start_meeting_point,
  );
  const endMapUrl = getGoogleMapsUrl(
    primaryMeetingLocation.end_meeting_map_url,
    primaryMeetingLocation.end_meeting_point,
  );
  const routeMapUrl = getGoogleMapsRouteUrl(
    primaryMeetingLocation.start_meeting_point,
    primaryMeetingLocation.end_meeting_point,
    startMapUrl || endMapUrl,
  );
  const routeMapEmbedUrl = getGoogleMapsEmbedUrl(
    primaryMeetingLocation.start_meeting_point,
    primaryMeetingLocation.end_meeting_point,
  );
  const hasMeetingInformation = Boolean(
    tour.meeting_details ||
      meetingLocations.length,
  );
  const tourTabs = [
    ["tour-info", "Tour info"],
    hasPriceAndInclusions && ["price-inclusions", "Price & inclusions"],
    highlights.length > 0 && ["tour-highlights", "Highlights"],
    galleryImages.length > 0 && ["tour-gallery", "Gallery"],
    hasMeetingInformation && ["meeting-details", "Meeting details"],
    reviews.length > 0 && ["tour-reviews", "Reviews"],
    faqs.length > 0 && ["tour-faqs", "FAQs"],
  ].filter(Boolean);

  return (
    <main className="top-space">
      <Hero image={tour.image} className="detail-hero">
        <div className="hero-content">
          {(tour.city || tour.category) && <Eyebrow>{[tour.city, ["festival", "unique"].includes(String(tour.category).toLowerCase()) ? "Festive" : tour.category].filter(Boolean).join(" · ")}</Eyebrow>}
          <div className="hero-facts">
            {(selectedDurationOption?.duration || tour.duration) && <span>{selectedDurationOption?.duration || tour.duration}</span>}
            {tour.time_slots?.length > 0 && <span>{tour.time_slots.map(formatTourTime).join(" · ")}</span>}
            {!tour.time_slots?.length && tour.start_time && <span>{formatTourTime(tour.start_time)}</span>}
            {bookingModeLabel && <span>{bookingModeLabel}</span>}
            {formatTripType(tour.trip_type) && <span>{formatTripType(tour.trip_type)}</span>}
          </div>
        </div>
      </Hero>
      <nav className="tour-section-tabs" aria-label="Tour sections">
        {tourTabs.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
      </nav>
      <section className="section detail-layout" id="tour-info">
        <div className="detail-content">
          <Eyebrow>Tour information</Eyebrow>
          <h2>{tour.title}</h2>
          {descriptionParagraphs.length > 0 && (
            <div className="tour-description">
              <p className="lead">{descriptionParagraphs.join(" ")}</p>
            </div>
          )}
          {tour.traveller_video_url && (
            <div className="tour-video-wrap">
              <video src={tour.traveller_video_url} controls preload="metadata">
                Your browser does not support video playback.
              </video>
            </div>
          )}
          {hasPriceAndInclusions && (
            <section className="tour-reference-section tour-detail-followup" id="price-inclusions">
              <Eyebrow>Price &amp; inclusions</Eyebrow>
              <h2>Tour details</h2>
              {hasBothBookingModes ? (
                <div className="tour-mode-comparison">
                  {modeComparisonDetails.map((item) => (
                    <article className={`tour-mode-comparison-card is-${item.mode.toLowerCase()}`} key={item.mode}>
                      <header>
                        <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
                        <div>
                          <span className="tour-mode-card-label">{item.mode} Tour</span>
                          <h3>{item.heading}</h3>
                        </div>
                      </header>
                      <p className="tour-mode-summary">{item.description}</p>
                      {item.price > 0 && (
                        <div className="tour-mode-price">
                          <small>{item.tiers.length ? "Starting price" : "Price"}</small>
                          <b><Money amount={item.price} /> <span>per person</span></b>
                        </div>
                      )}
                      {item.tiers.length > 0 && (
                        <div className="tour-group-price-table">
                          <div><b>Travellers</b><b>Price per person</b></div>
                          {item.tiers.map((tier) => <div key={tier.travellers}><span>{tier.travellers} {tier.travellers === 1 ? "person" : "people"}</span><strong><Money amount={tier.price_per_person} /></strong></div>)}
                        </div>
                      )}
                      {item.inclusions.length > 0 && (
                        <div className="tour-mode-inclusions">
                          <h4>What&apos;s included</h4>
                          <ul>{item.inclusions.map((inclusion) => <li key={inclusion}>{inclusion}</li>)}</ul>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <>
                  {hasMultipleDurations && <p className="tour-selected-duration">Compare prices for each available duration.</p>}
                  {!hasMultipleDurations && priceRows.length > 0 && <div className="tour-price-grid">{priceRows.map((item) => <article key={item.key || item.label}><div><h3>{item.label}</h3></div><b><Money amount={item.value} /> <small>per person</small></b></article>)}</div>}
                  {displayedGroupPriceTables.length > 0 && (
                    <div className={`tour-group-price-tables${hasMultipleDurations ? " tour-duration-price-tables" : ""}`}>
                      {displayedGroupPriceTables.map((table) => (
                        <article key={table.key || table.label}>
                          {table.duration && <span className="tour-price-mode">{table.label} prices</span>}
                          <h3>{table.duration || `${table.label} prices`}</h3>
                          <div className="tour-group-price-table">
                            <div><b>Travellers</b><b>Price per person</b></div>
                            {table.tiers.map((tier) => <div key={tier.travellers}><span>{tier.travellers} {tier.travellers === 1 ? "person" : "people"}</span><strong><Money amount={tier.price_per_person} /></strong></div>)}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                  {inclusions.length > 0 && <div className="tour-detail-inclusions"><article><h3>Included</h3><ul>{inclusions.map((item) => <li key={item}>{item}</li>)}</ul></article></div>}
                </>
              )}
              {tour.inclusion_groups?.length > 0 && <div className="tour-detail-inclusions">{(tour.inclusion_groups || []).map((group) => <article key={group.title}><h3>{group.title}</h3><ul>{(group.items || []).map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>}
            </section>
          )}
        </div>
        <aside className="booking-card">
          {bookingModeLabel && <span>{bookingModeLabel} tour</span>}
          {cardBookingModes.length > 1 && (
            <div className="booking-card-mode-picker">
              <b>Choose your tour style</b>
              <div>
                {cardBookingModes.map((mode) => (
                  <button
                    aria-pressed={selectedBookingMode === mode}
                    className={selectedBookingMode === mode ? "is-selected" : ""}
                    key={mode}
                    type="button"
                    onClick={() => selectCardBookingMode(mode)}
                  >
                    <b>{mode}</b>
                    <small>
                      {mode === "Shared"
                        ? "Join a small group"
                        : "Just for your group"}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          )}
          {selectedBookingPrice > 0 && (
            <div className="price">
              <b className="booking-price-by-mode"><Money amount={selectedBookingPrice} /></b>
              <span>Starting price per person</span>
            </div>
          )}
          <button className="primary-button booking-card-cta" onClick={openBooking}>
            Book this tour →
          </button>
          <div className="tour-booking-notes">
            {(hasDailyAvailability || specificAvailabilityDates.length > 0) && (
              <div className="tour-booking-availability">
                <b>Availability</b>
                {hasDailyAvailability && <p>Daily</p>}
                {specificAvailabilityDates.length > 0 && (
                  <>
                    <p>Specific dates</p>
                    <ul>{specificAvailabilityDates.map((date) => <li key={date}>{formatAvailabilityDate(date)}</li>)}</ul>
                  </>
                )}
              </div>
            )}
            <p>
              <b>Group size: up to {groupSizeLimit}</b>
            </p>
            {hasPrivateTourOption && (
              <p className="private-tour-note">
                If you wish to start at a different time, get picked up at a different location, or entirely customise the tour, please contact us at <a href="tel:+919619952139">+91 96199 52139</a>.
              </p>
            )}
          </div>
        </aside>
      </section>
      {bookingOpen && <BookingRequestModal tour={tour} session={session} prices={bookingPrices} initialDurationOptionId={durationOptionId} initialBookingMode={selectedBookingMode} onClose={closeBooking} />}

      {highlights.length > 0 && (
        <section className="section tour-reference-section" id="tour-highlights">
          <Eyebrow>Highlights</Eyebrow>
          <h2>What you will experience</h2>
          <div className="tour-highlight-list">
            {highlights.map((highlight, index) => (
              <details key={`${highlight.title}-${index}`}>
                <summary>
                  {highlight.title}
                  <span className="material-symbols-outlined">add</span>
                </summary>
                {highlight.description && <p>{highlight.description}</p>}
              </details>
            ))}
          </div>
        </section>
      )}
      {galleryImages.length > 0 && (
        <section className="section gallery" id="tour-gallery">
          <Eyebrow>Gallery</Eyebrow>
          <div className={`gallery-grid gallery-count-${Math.min(galleryImages.length, 3)}`}>{galleryImages.map((image, index) => <div className={`gallery-tile ${index === 0 ? "gallery-main" : ""}`} key={image}><img src={image} alt={`${tour.title} ${index + 1}`} /></div>)}</div>
        </section>
      )}
      {hasMeetingInformation && (
        <section className="section tour-reference-section tour-meeting" id="meeting-details">
          <Eyebrow>Meeting details</Eyebrow>
          <h2>Where to meet</h2>
          {selectedMeetingDetails && (
            <div className="tour-meeting-details">
              <span className="material-symbols-outlined" aria-hidden="true">info</span>
              <p>{selectedMeetingDetails}</p>
            </div>
          )}
          {routeMapEmbedUrl && (
            <div className="tour-map-embed">
              <iframe
                title={`Google map for ${tour.title}`}
                src={routeMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex="-1"
              />
              <a href={routeMapUrl} target="_blank" rel="noreferrer">
                <span className="material-symbols-outlined" aria-hidden="true">map</span>
                <span>
                  <b>{primaryMeetingLocation.start_meeting_point && primaryMeetingLocation.end_meeting_point ? meetingLocations.length > 1 ? "View the first start-to-end route" : "View the start-to-end route" : "View this meeting point"}</b>
                  <small>Open in Google Maps</small>
                </span>
                <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
              </a>
            </div>
          )}
          {meetingLocations.length > 0 && (
            <div className="tour-meeting-locations">
              {meetingLocations.map((location, index) => {
                const locationStartMapUrl = getGoogleMapsUrl(
                  location.start_meeting_map_url,
                  location.start_meeting_point,
                );
                const locationEndMapUrl = getGoogleMapsUrl(
                  location.end_meeting_map_url,
                  location.end_meeting_point,
                );
                const hasStartLocation = Boolean(
                  location.start_meeting_point || location.start_meeting_map_url,
                );
                const hasEndLocation = Boolean(
                  location.end_meeting_point || location.end_meeting_map_url,
                );
                if (!hasStartLocation && !hasEndLocation) return null;
                return (
                  <div className="tour-meeting-location-points" key={`meeting-location-${index}`}>
                    {hasStartLocation && (
                      <a className="tour-map-window" href={locationStartMapUrl} target="_blank" rel="noreferrer" aria-label={`Open the start meeting point ${index + 1} in Google Maps`}>
                        <span className="material-symbols-outlined" aria-hidden="true">trip_origin</span>
                        <span>
                          <small>Starting point</small>
                          <b>{location.start_meeting_point || "Open the start location"}</b>
                          <em>View in Google Maps</em>
                        </span>
                        <span className="material-symbols-outlined tour-map-window-arrow" aria-hidden="true">open_in_new</span>
                      </a>
                    )}
                    {hasEndLocation && (
                      <a className="tour-map-window" href={locationEndMapUrl} target="_blank" rel="noreferrer" aria-label={`Open the end meeting point ${index + 1} in Google Maps`}>
                        <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                        <span>
                          <small>Ending point</small>
                          <b>{location.end_meeting_point || "Open the end location"}</b>
                          <em>View in Google Maps</em>
                        </span>
                        <span className="material-symbols-outlined tour-map-window-arrow" aria-hidden="true">open_in_new</span>
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
      {reviews.length > 0 && (
        <section className="section tour-reference-section tour-reviews" id="tour-reviews">
          <Eyebrow>Guest experiences</Eyebrow>
          <h2>What travellers say</h2>
          <div className="quote-grid tour-reviews-grid">
            {reviews.map((item) => <TravellerReviewCard key={item.id} review={item} />)}
          </div>
        </section>
      )}
      {faqs.length > 0 && (
        <section className="section tour-reference-section" id="tour-faqs">
          <Eyebrow>FAQs</Eyebrow>
          <h2>Before you go</h2>
          <div className="tour-highlight-list">{faqs.map((faq, index) => <details key={`${faq.question}-${index}`}><summary>{faq.question}<span className="material-symbols-outlined">add</span></summary>{faq.answer && <p>{faq.answer}</p>}</details>)}</div>
        </section>
      )}
      {recommendedTours.length > 0 && (
        <section className="section recommended-tours" aria-labelledby="recommended-tours-title">
          <Eyebrow>More in {tour.city}</Eyebrow>
          <h2 id="recommended-tours-title">Recommended tours in {tour.city}</h2>
          <div className="recommended-tour-grid">
            {recommendedTours.map((item) => (
              <article key={item.id}>
                <img src={item.image} alt={item.title} />
                <div>
                  <span>{item.category || "Local experience"}</span>
                  <h3>{item.title}</h3>
                  <p><span className="material-symbols-outlined">location_on</span>{item.city}</p>
                  <p><span className="material-symbols-outlined">schedule</span>{item.duration}</p>
                  {Number(item.price_value) > 0 && <strong><Money amount={item.price_value} /></strong>}
                  <button onClick={() => go(`/tours/${item.id}`)}>View tour</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function Dharavi({ go, tours, session = null, initialBooking = false, tourId = null, city = "Mumbai", category = "Community" }) {
  const [activeTourTab, setActiveTourTab] = useState("tour-info");
  const [bookingOpen, setBookingOpen] = useState(initialBooking && Boolean(session?.token));
  const tour = tourId
    ? tours.find((item) => item.id === tourId)
    : tours.find((item) => item.city === city && item.category === category);
  const tourCity = tour?.city || city;
  const tourCategory = tour?.category || category;
  const fallbackTourTitle =
    category === "Community"
      ? "Dharavi Community Experience"
      : `${tourCity || "Local"} ${category || "Tour"}`;
  const tourTitle = tour?.title || fallbackTourTitle;
  const tourDescription =
    tour?.description ||
    `Discover the people, places, and stories that make ${tourCity || "this destination"} unforgettable.`;
  const bookingPrices = getTourBookingPrices(tour);
  const openBooking = () => {
    if (!session?.token) {
      const destination = new URL(window.location.href);
      destination.searchParams.set("booking", "1");
      go(`${destination.pathname}${destination.search}${destination.hash}`);
      return;
    }
    setBookingOpen(true);
  };
  const closeBooking = () => {
    setBookingOpen(false);
    const destination = new URL(window.location.href);
    if (destination.searchParams.has("booking")) {
      destination.searchParams.delete("booking");
      window.history.replaceState(
        {},
        "",
        `${destination.pathname}${destination.search}${destination.hash}`,
      );
    }
  };
  const galleryImages = tour?.gallery_images || [];
  const tourTabs = [
    ["tour-info", "Tour info"],
    ["price-inclusions", "Price & inclusions"],
    ["tour-highlights", "Highlights"],
    galleryImages.length > 0 && ["tour-gallery", "Gallery"],
    tour?.meeting_details && ["meeting-map", "Meeting & map"],
    ["tour-reviews", "Reviews"],
    tour?.faq_items?.length > 0 && ["tour-faqs", "FAQs"],
  ].filter(Boolean);
  const tourTabKey = tourTabs.map(([id]) => id).join("|");
  const isDharaviTour = tour
    ? /dharavi/i.test(tourTitle) || tour.category === "Community"
    : !tourId && category === "Community";
  useEffect(() => {
    const updateActiveTab = () => {
      const readingLine = window.scrollY + 245;
      const tabIds = tourTabKey.split("|").filter(Boolean);
      let current = tabIds[0];
      tabIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= readingLine) current = id;
      });
      setActiveTourTab(current);
    };
    updateActiveTab();
    window.addEventListener("scroll", updateActiveTab, { passive: true });
    window.addEventListener("hashchange", updateActiveTab);
    return () => {
      window.removeEventListener("scroll", updateActiveTab);
      window.removeEventListener("hashchange", updateActiveTab);
    };
  }, [tourTabKey]);
  const items = [
    [
      "eco",
      "Living industry",
      "Observe the $1B annual turnover ecosystem of recycling and manufacturing.",
    ],
    [
      "palette",
      "Kumbharwada pottery",
      "Visit the oldest settlement of potters and see their ancient techniques.",
    ],
    [
      "groups",
      "Community and culture",
      "Experience the harmonious blend of diverse cultures and faiths.",
    ],
    [
      "volunteer_activism",
      "Meaningful impact",
      "A portion of every tour fee supports local community educational projects.",
    ],
    ["storefront", "Small businesses", "Meet the makers, workshops and family businesses that keep Dharavi moving."],
    ["recycling", "Recycling expertise", "Follow the remarkable journey of materials being sorted, reused and transformed."],
    ["restaurant", "Local flavours", "Hear the food stories and everyday rituals that bring this neighbourhood together."],
    ["history_edu", "Stories from residents", "Discover Dharavi through lived experience, not headlines or assumptions."],
  ];
  const fallbackReviews = [
    ["Stephane, France", "A thoughtful, eye-opening introduction to Dharavi. Our guide explained the community with warmth, knowledge and respect."],
    ["Maya, United Kingdom", "The highlight of our Mumbai visit—personal, well paced and full of stories we would never have found alone."],
    ["Daniel, Australia", "Professional from start to finish. We came away with a much deeper understanding of the people and industries here."],
    ["Priya, India", "A meaningful experience for our family. The guide answered every question with honesty and care."],
    ["Elena, Spain", "A memorable tour led by someone who genuinely knows and loves the neighbourhood."],
  ];
  const reviews = (tour?.review_items?.length ? tour.review_items : fallbackReviews).map((item, index) => {
    if (Array.isArray(item)) return item;
    return [
      item?.name || item?.author || `Traveller ${index + 1}`,
      item?.review || item?.text || String(item || "A memorable locally led experience."),
    ];
  });
  const recommendedTours = [
    ...tours.filter(
      (item) =>
        item.city === tourCity &&
        item.category === tourCategory &&
        item.id !== tour?.id,
    ).sort((a, b) => Number(b.category === tourCategory) - Number(a.category === tourCategory)),
    { title: "Mumbai Street Food Tour", city: "Mumbai", category: "Food", duration: "3.5 hours", price: "₹3,050", image: images.food },
    { title: "Mumbai Heritage Walk", city: "Mumbai", category: "Heritage", duration: "3 hours", price: "₹2,500", image: images.heritage },
    { title: "Dharavi Pottery Workshop", city: "Mumbai", category: "Community", duration: "3 hours", price: "₹2,200", image: images.pottery },
    { title: "Delhi City Discovery", city: "Delhi", category: "City", duration: "8 hours", price: "₹3,400", image: images.delhi },
    { title: "Delhi Heritage & Haveli Walk", city: "Delhi", category: "Heritage", duration: "4.5 hours", price: "₹2,300", image: images.heritage },
    { title: "Delhi Food & Bazaar Trail", city: "Delhi", category: "Food", duration: "4 hours", price: "₹2,600", image: images.food },
  ]
    .filter((item, index, list) =>
      item.city === tourCity &&
      item.category === tourCategory &&
      item.title !== tourTitle &&
      list.findIndex((candidate) => candidate.title === item.title) === index,
    )
    .slice(0, 3);
  return (
    <main className="top-space">
      <Hero image={tour?.image || images.dharavi} className="detail-hero">
        <div className="hero-content">
          <Eyebrow>{tourCity || "India"} Experiences</Eyebrow>
          <h1>{tourTitle}</h1>
          <div className="hero-facts">
            <span>★ 4.9 (124 reviews)</span>
            <span>◷ 2 Hours</span>
          </div>
        </div>
      </Hero>
      <nav className="tour-section-tabs" aria-label="Dharavi tour sections">
        {tourTabs.map(([id, label]) => (
          <a className={activeTourTab === id ? "active" : ""} href={`#${id}`} key={id} onClick={() => setActiveTourTab(id)}>{label}</a>
        ))}
      </nav>
      <section className="section detail-layout" id="tour-info">
        <div className="detail-content">
          <Eyebrow>Tour info</Eyebrow>
          <h2>{isDharaviTour ? "Discover the Real Dharavi" : `Discover ${tourTitle}`}</h2>
          <p className="lead">
            {tourDescription}
          </p>
          {tour?.traveller_video_url && (
            <div className="tour-video-wrap">
              <video src={tour.traveller_video_url} controls preload="metadata">Your browser does not support video playback.</video>
            </div>
          )}
          <p>{isDharaviTour ? "Our walk isn't just about observation; it's about connection. You'll witness the intricate processes of the leather industry, the delicate craftsmanship of the Kumbharwada pottery colony, and the remarkable recycling ecosystem that processes Mumbai's plastic and metal." : "Your local guide will share the stories, context, and everyday details that make this experience memorable."}</p>
          <div className="experience-grid">
            {items.map(([icon, title, text]) => (
              <article key={title}>
                <span className="material-symbols-outlined">{icon}</span>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="booking-card">
          <span>What's Included</span>
          <h3>Walk with a local</h3>
          <ul>
            <li>
              2-hour guided walk through residential and industrial areas.
            </li>
            <li>Deep local insights from guides who live in the community.</li>
            <li>Bottled water and sanitization supplies.</li>
          </ul>
          <div className="price">
            <small>Price</small>
            <b className="booking-price-by-mode">{formatInr(bookingPrices.shared)}</b>
            <b>₹1,500</b>
          </div>
          <button
            className="primary-button"
            onClick={openBooking}
          >
            Book this tour →
          </button>
          <p className="cancel">
            ✓ Secure booking & local support
            <br />✓ Free cancellation up to 24h before
          </p>
        </aside>
      </section>
      {bookingOpen && (
        <BookingRequestModal
          tour={tour}
          title={tourTitle}
          session={session}
          prices={bookingPrices}
          onClose={closeBooking}
        />
      )}
      <section className="section tour-reference-section" id="price-inclusions">
        <Eyebrow>Price & inclusions</Eyebrow>
        <h2>Choose the tour that suits you</h2>
        <div className="tour-price-grid">
          <article><span className="material-symbols-outlined">group</span><div><h3>Shared tour</h3><p>Meet fellow curious travellers in a small group.</p></div><b>From ₹1,500 <small>per person</small></b><ul><li>Resident local guide</li><li>2-hour walking tour</li><li>Community contribution included</li></ul></article>
          <article><span className="material-symbols-outlined">lock</span><div><h3>Private tour</h3><p>A flexible experience exclusively for your group.</p></div><b>From ₹3,500 <small>per group</small></b><ul><li>Private local guide</li><li>Flexible start time</li><li>Personalised pace</li></ul></article>
        </div>
      </section>
      <section className="section tour-reference-section" id="tour-highlights">
        <Eyebrow>Highlights</Eyebrow>
        <h2>What you will experience</h2>
        <div className="tour-highlight-list">
          {items.map(([icon, title, text]) => <details key={title}><summary><span className="material-symbols-outlined">{icon}</span>{title}<span className="material-symbols-outlined">add</span></summary><p>{text}</p></details>)}
        </div>
      </section>
      {galleryImages.length > 0 && (
        <section className="section gallery" id="tour-gallery">
          <Eyebrow>Visual journey</Eyebrow>
          <h2>Moments from {tourTitle}</h2>
          <div className={`gallery-grid gallery-count-${Math.min(galleryImages.length, 3)}`}>
            {galleryImages.map((image, index) => (
              <div className={`gallery-tile ${index === 0 ? "gallery-main" : ""}`} key={image}><img src={image} alt="" /></div>
            ))}
          </div>
        </section>
      )}
      <section className="section tour-reference-section tour-meeting" id="meeting-map">
        <Eyebrow>Meeting & map</Eyebrow>
        <h2>Meet your guide in Mumbai</h2>
        <div className="meeting-grid"><div><h3>Starting point</h3><p>Churchgate Railway Station, Mumbai. Your guide will confirm the exact meeting point and time after booking.</p><h3>Ending point</h3><p>Dharavi, near Mahim Station. Your guide can help you with onward transport.</p></div><div className="meeting-map-card"><span className="material-symbols-outlined">location_on</span><b>Mumbai · Churchgate to Dharavi</b><small>Meeting details are sent with your confirmation.</small></div></div>
      </section>
      <section className="section tour-reference-section tour-reviews" id="tour-reviews">
        <Eyebrow>Guest experiences</Eyebrow>
        <h2>What travellers say</h2>
        <div className="tour-reviews-grid">
          {reviews.map(([name, review]) => (
            <blockquote key={name}>“{review}”<footer>— {name} · <span>★★★★★</span></footer></blockquote>
          ))}
        </div>
        <blockquote>“A thoughtful, eye-opening introduction to Dharavi. Our guide explained the community with warmth, knowledge and respect.”<footer>— Stephane, France · <span>★★★★★</span></footer></blockquote>
      </section>
      <section className="section tour-reference-section" id="tour-faqs">
        <Eyebrow>FAQs</Eyebrow>
        <h2>Before you go</h2>
        <div className="tour-highlight-list tour-extra-faqs">
          <details><summary>How much walking is involved?<span className="material-symbols-outlined">add</span></summary><p>The tour lasts around two hours at a relaxed pace, with plenty of time to pause and ask questions.</p></details>
          <details><summary>What should I wear?<span className="material-symbols-outlined">add</span></summary><p>Wear comfortable walking shoes and light clothing suitable for Mumbai’s weather.</p></details>
          <details><summary>Can I book a private guide?<span className="material-symbols-outlined">add</span></summary><p>Yes. Select a private tour when requesting your booking and we will confirm guide availability.</p></details>
        </div>
        <div className="tour-highlight-list"><details><summary>Is the tour respectful and ethical?<span className="material-symbols-outlined">add</span></summary><p>Yes. Tours are led by local guides and focus on Dharavi’s people, enterprise and culture with respect for residents’ privacy.</p></details><details><summary>Can I take photographs?<span className="material-symbols-outlined">add</span></summary><p>Photography is limited in residential areas. Your guide will explain where photos are appropriate.</p></details><details><summary>Is the tour suitable for children?<span className="material-symbols-outlined">add</span></summary><p>Families are welcome. Please contact us for guidance on the best format for your group.</p></details></div>
      </section>
      {recommendedTours.length > 0 && <section className="section recommended-tours" aria-labelledby="recommended-tours-title">
        <Eyebrow>Recommended</Eyebrow>
        <h2 id="recommended-tours-title">Other Tours You May Like</h2>
        <div className="recommended-tour-grid">
          {recommendedTours.map((item) => (
            <article key={item.title}>
              <img src={item.image} alt="" />
              <div>
                <span>{item.mode || "Shared"} / group</span>
                <h3>{item.title}</h3>
                <p><span className="material-symbols-outlined">location_on</span>Departure: {item.city || tourCity}</p>
                <p><span className="material-symbols-outlined">schedule</span>Duration: {item.duration}</p>
                <strong>{item.price}</strong>
                <button
                  onClick={() => go(
                    item.id
                      ? `/tours/${item.id}`
                      : `/tours?city=${encodeURIComponent(item.city || tourCity)}&category=${encodeURIComponent(item.category)}&view=detail`,
                  )}
                >
                  View tour
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>}
    </main>
  );
}

function normalizeTourPricingTiers(tiers) {
  return Array.isArray(tiers)
    ? tiers
        .map((tier) => ({
          travellers: Number(tier?.travellers),
          price_per_person: Number(tier?.price_per_person),
        }))
        .filter(
          (tier) =>
            Number.isInteger(tier.travellers) &&
            tier.travellers > 0 &&
            Number.isFinite(tier.price_per_person) &&
            tier.price_per_person > 0,
        )
        .sort((left, right) => left.travellers - right.travellers)
    : [];
}

function getTourAvailableModes(tour, pricingOverride = null) {
  const pricing = pricingOverride && typeof pricingOverride === "object"
    ? pricingOverride
    : tour?.pricing || {};
  const configuredVariants = Array.isArray(pricing.available_variants)
    ? pricing.available_variants
    : [];
  const variantModes = TOUR_VARIANT_OPTIONS.filter((variant) => {
    if (configuredVariants.includes(variant)) return true;
    if (variant === "Half Day") return Array.isArray(pricing.half_day_tiers) && pricing.half_day_tiers.length > 0;
    if (variant === "Full Day") return Array.isArray(pricing.full_day_tiers) && pricing.full_day_tiers.length > 0;
    return false;
  });
  if (variantModes.length) return variantModes;
  const configuredModes = Array.isArray(pricing.available_modes)
    ? pricing.available_modes
    : [];
  const availableModes = ["Shared", "Private"].filter((mode) =>
    configuredModes.includes(mode),
  );
  if (availableModes.length) return availableModes;

  if (tour?.mode === "Private") return ["Private"];
  if (tour?.mode === "Both" || tour?.mode === "Shared & Private") {
    return ["Shared", "Private"];
  }

  const hasLegacyPrivatePricing = Boolean(
    Number(tour?.private_price) > 0 ||
      (Array.isArray(pricing.private_tiers) && pricing.private_tiers.length),
  );
  return hasLegacyPrivatePricing ? ["Shared", "Private"] : ["Shared"];
}

function getTourDurationOptions(tour) {
  const rawOptions = Array.isArray(tour?.pricing?.duration_options)
    ? tour.pricing.duration_options
    : [];
  const durationOptions = rawOptions
    .map((option) => {
      const id = typeof option?.id === "string" ? option.id.trim() : "";
      const duration = typeof option?.duration === "string"
        ? option.duration.trim()
        : "";
      if (!id || !duration) return null;
      return {
        id,
        duration,
        pricing: option,
        availableModes: getTourAvailableModes(tour, option),
        legacy: false,
      };
    })
    .filter(Boolean);
  if (durationOptions.length) return durationOptions;

  const pricing = tour?.pricing || {};
  return [{
    id: "default",
    duration: String(tour?.duration || "").trim(),
    pricing,
    availableModes: getTourAvailableModes(tour, pricing),
    legacy: true,
  }];
}

function getTourDurationOption(tour, durationOptionId) {
  const durationOptions = getTourDurationOptions(tour);
  return durationOptions.find((option) => option.id === durationOptionId) ||
    durationOptions[0] ||
    null;
}

function getTourBookingPrices(tour, durationOptionId = null) {
  const durationOption = getTourDurationOption(tour, durationOptionId);
  const pricing = durationOption?.pricing || tour?.pricing || {};
  const sharedTiers = normalizeTourPricingTiers(pricing.shared_tiers);
  const privateTiers = normalizeTourPricingTiers(pricing.private_tiers);
  const halfDayTiers = normalizeTourPricingTiers(pricing.half_day_tiers);
  const fullDayTiers = normalizeTourPricingTiers(pricing.full_day_tiers);
  const minimumTierPrice = (tiers) =>
    tiers.length ? Math.min(...tiers.map((tier) => tier.price_per_person)) : 0;
  const basePrice = durationOption?.legacy
    ? Number(tour?.price_value ?? tour?.price) || 0
    : 0;
  const availableModes = durationOption?.availableModes?.length
    ? durationOption.availableModes
    : getTourAvailableModes(tour, pricing);
  const sharedPrice = availableModes.includes("Shared")
    ? minimumTierPrice(sharedTiers) || basePrice
    : 0;
  const privatePrice = availableModes.includes("Private")
    ? minimumTierPrice(privateTiers) ||
      (durationOption?.legacy ? Number(tour?.private_price) : 0) ||
      (durationOption?.legacy && tour?.mode === "Private" ? basePrice : 0)
    : 0;
  const halfDayPrice = availableModes.includes("Half Day")
    ? minimumTierPrice(halfDayTiers)
    : 0;
  const fullDayPrice = availableModes.includes("Full Day")
    ? minimumTierPrice(fullDayTiers)
    : 0;
  return {
    durationOption,
    availableModes,
    shared: sharedPrice,
    private: privatePrice,
    halfDay: halfDayPrice,
    fullDay: fullDayPrice,
    sharedTiers,
    privateTiers,
    halfDayTiers,
    fullDayTiers,
  };
}

function getTourTravelStyleLabel(tour, durationOptionId = null) {
  if (!tour) return "";
  const availableModes = getTourBookingPrices(tour, durationOptionId).availableModes;
  return availableModes.join(" & ") || tour.mode || "";
}

function createDurationOptionId() {
  return `duration-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function getTourEditorDurationOptions(tour) {
  return getTourDurationOptions(tour).map((option) => {
    const sharedTiers = normalizeTourPricingTiers(option.pricing?.shared_tiers);
    const privateTiers = normalizeTourPricingTiers(option.pricing?.private_tiers);
    const halfDayTiers = normalizeTourPricingTiers(option.pricing?.half_day_tiers);
    const fullDayTiers = normalizeTourPricingTiers(option.pricing?.full_day_tiers);
    const numericMatch = String(option.duration || "").match(/^(\d+)\s*(hour|hours|day|days|minute|minutes)(?:\s+(\d+)\s*minutes?)?$/i);
    const durationValue = option.pricing?.duration_value || (numericMatch ? Number(numericMatch[1]) : "");
    const durationUnit = option.pricing?.duration_unit || (numericMatch?.[2].toLowerCase().startsWith("day") ? "days" : numericMatch?.[2].toLowerCase().startsWith("minute") ? "minutes" : "hours");
    const durationMinutes = option.pricing?.duration_minutes ?? (numericMatch?.[3] ? Number(numericMatch[3]) : 0);
    return {
      id: option.legacy ? createDurationOptionId() : option.id,
      duration: option.duration || "",
      duration_type: option.pricing?.duration_type || (tour?.trip_type === "Full Day Trip" ? "Full Day" : "Half Day"),
      duration_value: durationValue,
      duration_unit: durationUnit,
      duration_minutes: durationMinutes,
      shared_slots: Number(option.pricing?.shared_slots) || Number(tour?.capacity) || 20,
      private_slots: Number(option.pricing?.private_slots) || Number(tour?.capacity) || 20,
      half_day_slots: Number(option.pricing?.half_day_slots) || Number(tour?.capacity) || 20,
      full_day_slots: Number(option.pricing?.full_day_slots) || Number(tour?.capacity) || 20,
      pricing_modes: option.availableModes.length
        ? option.availableModes
        : ["Shared"],
      pricing_variants: (() => {
        const configured = Array.isArray(option.pricing?.available_variants) && option.pricing.available_variants.length
          ? option.pricing.available_variants
          : option.availableModes.length ? option.availableModes : ["Shared"];
        return TOUR_VARIANT_OPTIONS.filter((variant) => configured.includes(variant));
      })(),
      shared_pricing_tiers: sharedTiers.length
        ? sharedTiers
        : [{
            travellers: 1,
            price_per_person: option.legacy ? tour?.price || "" : "",
          }],
      private_pricing_tiers: privateTiers.length
        ? privateTiers
        : [{
            travellers: 1,
            price_per_person: option.legacy
              ? tour?.private_price || tour?.price || ""
              : "",
          }],
      half_day_pricing_tiers: halfDayTiers.length
        ? halfDayTiers
        : [{ travellers: 1, price_per_person: "" }],
      full_day_pricing_tiers: fullDayTiers.length
        ? fullDayTiers
        : [{ travellers: 1, price_per_person: "" }],
    };
  });
}

function getTourBookingPrice(prices, bookingMode, travellers) {
  const tiers = getTourVariantTiers(prices, bookingMode);
  return (
    tiers.find((tier) => tier.travellers === travellers)?.price_per_person ||
    getTourVariantPrice(prices, bookingMode) ||
    0
  );
}

function getTourVariantTiers(prices, variant) {
  if (variant === "Private") return prices?.privateTiers || [];
  if (variant === "Half Day") return prices?.halfDayTiers || [];
  if (variant === "Full Day") return prices?.fullDayTiers || [];
  return prices?.sharedTiers || [];
}

function getTourVariantPrice(prices, variant) {
  if (variant === "Private") return prices?.private || 0;
  if (variant === "Half Day") return prices?.halfDay || 0;
  if (variant === "Full Day") return prices?.fullDay || 0;
  return prices?.shared || 0;
}

function BookingRequestModal({
  tour,
  title,
  session,
  prices,
  initialDurationOptionId = null,
  initialBookingMode = null,
  onClose,
}) {
  const durationOptions = getTourDurationOptions(tour);
  const durationOptionsKey = durationOptions.map((option) => option.id).join(",");
  const [durationOptionId, setDurationOptionId] = useState(
    () => initialDurationOptionId || durationOptions[0]?.id || "default",
  );
  const selectedDurationOption = getTourDurationOption(tour, durationOptionId);
  const selectedPrices = tour
    ? getTourBookingPrices(tour, durationOptionId)
    : prices;
  const availableBookingModes = selectedPrices?.availableModes?.length
    ? selectedPrices.availableModes
    : getTourAvailableModes(tour);
  const availableBookingModesKey = availableBookingModes.join(",");
  const [bookingMode, setBookingMode] = useState(
    () => initialBookingMode || availableBookingModes[0] || "Shared",
  );
  const [travellers, setTravellers] = useState(2);
  const [travellerDetails, setTravellerDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [paying, setPaying] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const paymentVerificationInProgress = useRef(false);
  const { quote: paymentQuote, formattedAmount: paymentAmount, quoteError, refreshQuote } = usePaymentQuote({
    apiBaseUrl, token: session?.token, booking: createdBooking, enabled: !paymentComplete && !paying,
  });
  const generalTimeSlots = useMemo(
    () =>
      [...new Set(
        (tour?.pricing?.time_slot_modes?.length
          ? tour.time_slots.filter((_, index) => (tour.pricing.time_slot_modes[index] || []).includes(bookingMode))
          : tour?.time_slots?.length
          ? tour.time_slots
          : tour?.start_time
            ? [tour.start_time]
            : []
        ).filter(Boolean),
      )],
    [bookingMode, tour?.start_time, tour?.time_slots, tour?.pricing?.time_slot_modes],
  );
  const pricingTiers = useMemo(
    () => getTourVariantTiers(selectedPrices, bookingMode),
    [bookingMode, selectedPrices],
  );
  const travellerOptions = useMemo(
    () =>
      pricingTiers.length
        ? pricingTiers.map((tier) => tier.travellers)
        : Array.from(
            { length: Math.min(Math.max(Number(tour?.capacity) || 8, 8), 50) },
            (_, index) => index + 1,
          ),
    [pricingTiers, tour?.capacity],
  );
  const availableTimeSlots = generalTimeSlots;
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(
    availableTimeSlots[0] || "",
  );
  const unitPrice = getTourBookingPrice(selectedPrices, bookingMode, travellers);
  const total = unitPrice * travellers;
  const selectedTourTitle = title || tour?.title || "Tour enquiry";
  const today = new Date().toISOString().slice(0, 10);
  useEffect(() => {
    const optionIds = durationOptionsKey
      ? durationOptionsKey.split(",")
      : [];
    if (!optionIds.includes(durationOptionId)) {
      setDurationOptionId(optionIds[0] || "default");
    }
  }, [durationOptionId, durationOptionsKey]);
  useEffect(() => {
    const modes = availableBookingModesKey
      ? availableBookingModesKey.split(",")
      : ["Shared"];
    if (!modes.includes(bookingMode)) setBookingMode(modes[0]);
  }, [availableBookingModesKey, bookingMode]);
  useEffect(() => {
    if (!travellerOptions.includes(travellers)) {
      setTravellers(travellerOptions[0] || 1);
    }
  }, [travellerOptions, travellers]);
  useEffect(() => {
    if (!availableTimeSlots.includes(selectedTimeSlot)) {
      setSelectedTimeSlot(availableTimeSlots[0] || "");
    }
  }, [availableTimeSlots, selectedTimeSlot]);
  const startTimeSlot = selectedTimeSlot
    ? `${tour.schedule_type === "Daily" ? "Daily" : tour.trip_type === "Festival special" ? "Festive" : "Tour"} · ${formatTourTime(selectedTimeSlot)}`
    : "";
  useEffect(() => {
    if (!session?.token) return undefined;
    let cancelled = false;
    fetch(`${apiBaseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${session.token}` },
    })
      .then(async (response) => {
        const body = await response.json().catch(() => ({}));
        if (!response.ok)
          throw new Error(
            formatApiError(body.detail, "Unable to load your profile details."),
          );
        if (!cancelled) {
          setTravellerDetails((current) => ({
            name: body.name || current.name,
            email: body.email || current.email,
            phone: body.phone || current.phone,
          }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [session?.token]);
  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const requestDetails = [
      selectedDurationOption?.duration && `Duration: ${selectedDurationOption.duration}`,
      `Tour style: ${bookingMode}`,
      `Preferred date: ${values.date}`,
      startTimeSlot && `Start time slot: ${startTimeSlot}`,
      `Travellers: ${travellers}`,
      `Estimated amount: ${formatInr(total)}`,
      values.message?.trim(),
    ].filter(Boolean).join("\n");
    try {
      if (!session?.token) throw new Error("Please sign in before booking this tour.");
      if (!tour?.id) throw new Error("Tour details are still loading. Please try again.");
      const response = await fetch(`${apiBaseUrl}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.token}`,
          "Idempotency-Key": crypto.randomUUID(),
        },
        body: JSON.stringify({
          tour_id: tour.id,
          travel_date: values.date,
          travellers,
          booking_mode: bookingMode,
          duration_option_id: selectedDurationOption?.id || undefined,
          contact_phone: values.phone,
          special_requests: `Guest: ${values.name}; Email: ${values.email}\n${requestDetails}`,
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to book this tour."));
      setCreatedBooking(body);
      setTermsAccepted(false);
      setSubmitted(true);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSubmitting(false);
    }
  };
  const startRazorpayCheckout = async () => {
    if (!createdBooking?.id) return;
    if (!termsAccepted) {
      setStatus("Please accept the Payment Terms & Conditions before paying.");
      return;
    }
    setPaying(true);
    setStatus("");
    paymentVerificationInProgress.current = false;
    try {
      if (!window.Razorpay) {
        throw new Error("The Razorpay checkout could not be loaded. Please refresh and try again.");
      }
      const orderResponse = await fetch(`${apiBaseUrl}/api/create-order`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session?.token || ""}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentOrderDetails(createdBooking.id, paymentQuote)),
      });
      const order = await orderResponse.json().catch(() => ({}));
      if (!orderResponse.ok) {
        throw new Error(
          formatApiError(order.detail, "Unable to start the Razorpay payment."),
        );
      }
      const checkout = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Nomad Wanderers",
        description: `${createdBooking.tour_title} · Booking #${createdBooking.id}`,
        order_id: order.order_id,
        prefill: { name: travellerDetails.name, email: travellerDetails.email, contact: travellerDetails.phone },
        handler: async (payment) => {
          paymentVerificationInProgress.current = true;
          try {
            const verificationResponse = await fetch(`${apiBaseUrl}/api/verify-payment`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${session?.token || ""}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payment),
            });
            const verification = await verificationResponse.json().catch(() => ({}));
            if (!verificationResponse.ok || !verification.success) {
              throw new Error(
                formatApiError(
                  verification.detail,
                  "Payment could not be verified. Please contact us before trying again.",
                ),
              );
            }
            setCreatedBooking(verification.booking);
            setPaymentComplete(true);
          } catch (error) {
            setStatus(error.message);
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            if (!paymentVerificationInProgress.current) setPaying(false);
          },
        },
        theme: { color: "#1f6b50" },
      });
      checkout.on("payment.failed", (response) => {
        setPaying(false);
        setStatus(
          response?.error?.description || "The payment was not completed. Please try again.",
        );
      });
      checkout.open();
    } catch (error) {
      setStatus(error.message);
      setPaying(false);
    }
  };
  return (
    <div className="booking-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="booking-modal-close" type="button" onClick={onClose} aria-label="Close booking form">×</button>
        <div className="booking-modal-header">
          <Eyebrow>Reserve your place</Eyebrow>
          <h2 id="booking-modal-title">Book this tour</h2>
          <p>Choose your preferences. We will confirm final availability with you.</p>
        </div>
        {submitted ? (
          <div className="booking-modal-success">
            <span className="material-symbols-outlined">check_circle</span>
            <h3>{paymentComplete ? "Payment confirmed" : "Booking saved"}</h3>
            <p>
              {paymentComplete
                ? `Your payment for ${createdBooking?.tour_title || selectedTourTitle} has been verified and your booking is confirmed.`
                : `Booking #${createdBooking?.id || ""} is ready for secure payment with Razorpay.`}
            </p>
            {!paymentComplete && (
              <>
                <PaymentTermsAcceptance
                  accepted={termsAccepted}
                  onChange={setTermsAccepted}
                  disabled={paying}
                />
                <PaymentQuoteStatus error={quoteError} onRetry={refreshQuote} />
                <button
                  className="primary-button"
                  type="button"
                  disabled={paying || !termsAccepted || !paymentQuote}
                  onClick={startRazorpayCheckout}
                >
                  {paying
                    ? "Opening secure checkout…"
                    : paymentQuote ? `Pay ${paymentAmount} with Razorpay` : quoteError ? "Payment amount unavailable" : "Preparing payment amount…"}
                </button>
              </>
            )}
            {status && <p className="form-status error">{status}</p>}
            <button className="outline-button" type="button" onClick={onClose}>
              {paymentComplete ? "Done" : "Pay later from my bookings"}
            </button>
          </div>
        ) : (
          <form className="booking-modal-form" onSubmit={submit}>
            <label>Selected tour<input value={selectedTourTitle} readOnly /></label>
            {durationOptions.length > 1 ? (
              <div className="booking-modal-duration-picker">
                <span>Choose a duration</span>
                <div>
                  {durationOptions.map((option) => (
                    <label className={durationOptionId === option.id ? "selected" : ""} key={option.id}>
                      <input name="duration_option_id" type="radio" value={option.id} checked={durationOptionId === option.id} onChange={() => setDurationOptionId(option.id)} />
                      <b>{option.duration}</b>
                    </label>
                  ))}
                </div>
              </div>
            ) : (
              <input name="duration_option_id" type="hidden" value={selectedDurationOption?.id || "default"} />
            )}
            <label>
              Selected tour style
              <input value={`${bookingMode} tour`} readOnly />
            </label>
            <input name="booking_mode" type="hidden" value={bookingMode} />
            <div className="form-row">
              <label>Preferred date<input name="date" required type="date" min={today} /></label>
              <label>Travellers<select name="travellers" value={travellers} onChange={(event) => setTravellers(Number(event.target.value))}>
                {travellerOptions.map((count) => <option value={count} key={count}>{count} {count === 1 ? "traveller" : "travellers"}</option>)}
              </select></label>
            </div>
            {availableTimeSlots.length > 1 ? (
              <label>
                Departure time
                <select value={selectedTimeSlot} onChange={(event) => setSelectedTimeSlot(event.target.value)}>
                  {availableTimeSlots.map((slot) => <option value={slot} key={slot}>{formatTourTime(slot)}</option>)}
                </select>
              </label>
            ) : startTimeSlot && (
              <label>Departure time<input value={startTimeSlot} readOnly /></label>
            )}
            <label>Your name<input name="name" required value={travellerDetails.name} onChange={(event) => setTravellerDetails((current) => ({ ...current, name: event.target.value }))} placeholder="Your full name" /></label>
            <div className="form-row">
              <label>Email address<input name="email" required type="email" value={travellerDetails.email} onChange={(event) => setTravellerDetails((current) => ({ ...current, email: event.target.value }))} placeholder="you@example.com" /></label>
              <label>Phone or WhatsApp<input name="phone" required type="tel" value={travellerDetails.phone} onChange={(event) => setTravellerDetails((current) => ({ ...current, phone: event.target.value }))} placeholder="+91 96199 52139" /></label>
            </div>
            <label>Anything we should know?<textarea name="message" rows="3" placeholder="Accessibility needs, celebration plans, or questions..." /></label>
            <div className="booking-modal-bottom">
              <div className="booking-price-summary">
                <span><Money amount={unitPrice} /> × {travellers} {bookingMode.toLowerCase()}</span>
                <b><Money amount={total} /></b>
                <CurrencyPaymentNote />
                <small>Pay securely with Razorpay after creating your booking.</small>
              </div>
            </div>
            <button className="primary-button" type="submit" disabled={submitting}>{submitting ? "Booking tour…" : "Book this tour →"}</button>
            {status && <p className="admin-status">{status}</p>}
          </form>
        )}
      </section>
    </div>
  );
}

function formatTourTime(value) {
  const [hours, minutes] = String(value).split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function formatInr(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const requestedTour =
    new URLSearchParams(window.location.search).get("tour") || "";
  return (
    <main className="top-space">
      <Hero
        image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2000&q=85"
        className="contact-hero"
      >
        <div className="hero-content center">
          <Eyebrow>Get in Touch</Eyebrow>
          <h1>Let's Plan Your Journey</h1>
          <p>
            Expertly guided adventures across India, tailored to your nomadic
            spirit. Reach out to Raj and the team to begin your story.
          </p>
          <div className="contact-links">
            <a href="https://wa.me/919619952139">◉ +91 96199 52139</a>
            <a href="tel:+919619952139">☎ +91 96199 52139</a>
            <a href="mailto:wanderersnomad@gmail.com">
              ✉ wanderersnomad@gmail.com
            </a>
          </div>
        </div>
      </Hero>
      <section className="section contact-grid">
        <div>
          <Eyebrow>We are here</Eyebrow>
          <h2>Get in Touch with Our Team</h2>
          <p className="lead">
            We're here to help you design the perfect Indian adventure. Whether
            you're looking for a private tour, a corporate event, or a custom
            itinerary, reach out and let's start the conversation.
          </p>
          <div className="office-card">
            <b>Main Office</b>
            <p>Dharavi, Mumbai, 400017</p>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <h2>Send a Message</h2>
          <p>
            Fill out the form below and we'll start crafting your experience.
          </p>
          <label>
            Your name
            <input required placeholder="Your full name" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            I'm interested in
            <select defaultValue={requestedTour}>
              <option value="" disabled>
                Select an experience
              </option>
              <option>Mumbai City Tours</option>
              <option>Market Tours</option>
              <option>Heritage Walking Tours</option>
              <option>Bicycle Tours</option>
              <option>Dharavi Slum Tours</option>
              <option>Custom multi-day itinerary</option>
            </select>
          </label>
          <label>
            Preferred date
            <input required type="date" />
          </label>
          <label>
            Number of travellers
            <select defaultValue="2">
              <option value="1">1 traveller</option>
              <option value="2">2 travellers</option>
              <option value="3-5">3–5 travellers</option>
              <option value="6+">6+ travellers</option>
            </select>
          </label>
          <label>
            Tell us about your trip
            <textarea
              rows="4"
              placeholder="Dates, group size, and anything you have in mind..."
            />
          </label>
          <button className="primary-button" type="submit">
            Send Booking Request <span>→</span>
          </button>
          {sent && (
            <p className="success">
              Thank you! Your request has been sent. Raj will reach out shortly.
            </p>
          )}
        </form>
      </section>
      <section className="newsletter">
        <div>
          <Eyebrow>Community</Eyebrow>
          <h2>Join the Nomad Community</h2>
          <p>
            Get curated travel stories, seasonal guidebooks, and exclusive early
            access to our tours.
          </p>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <input
            type="email"
            aria-label="Email address"
            placeholder="Your email address"
          />
          <button>Subscribe</button>
        </form>
      </section>
    </main>
  );
}

function ContactFlow() {
  const [sent, setSent] = useState(false);
  const query = new URLSearchParams(window.location.search);
  const requestedTour = query.get("tour") || "";
  const intent = query.get("intent") || "contact";
  const isCustom = intent === "custom";
  const isBooking = intent === "book" || Boolean(requestedTour);
  const title = isCustom
    ? "Plan Your Trip"
    : isBooking
      ? "Book Your Tour"
      : "Contact Our Team";
  const description = isCustom
    ? "Tell us how you like to travel and we will create a considered India itinerary around you."
    : isBooking
      ? "Share your preferred date and group size. Our team will confirm availability and the next steps."
      : "Questions, ideas, or a quick hello — send us a message and our local team will be glad to help.";
  const buttonText = isCustom
    ? "Send Journey Request →"
    : isBooking
      ? "Book this tour →"
      : "Send Message →";
  const successMessage = isCustom
    ? "Thank you! We will be in touch to shape your journey."
    : isBooking
      ? "Thank you! We will confirm your booking request shortly."
      : "Thank you! Your message has been sent.";
  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <main className="top-space">
      <Hero
        image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2000&q=85"
        className="contact-hero"
      >
        <div className="hero-content center">
          <Eyebrow>
            {isCustom
              ? "Tailored travel"
              : isBooking
                ? "Tour booking"
                : "Get in touch"}
          </Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="contact-links">
            <a href="https://wa.me/919619952139">◉ Chat on WhatsApp</a>
            <a href="tel:+919619952139">☎ +91 96199 52139</a>
            <a href="mailto:wanderersnomad@gmail.com">
              ✉ wanderersnomad@gmail.com
            </a>
          </div>
        </div>
      </Hero>
      <section className="section contact-grid">
        <div>
          <Eyebrow>
            {isCustom
              ? "Your trip, your way"
              : isBooking
                ? "A few final details"
                : "We are here"}
          </Eyebrow>
          <h2>
            {isCustom
              ? "A journey built around you."
              : isBooking
                ? "Reserve your place with confidence."
                : "How can we help?"}
          </h2>
          <p className="lead">
            {isCustom
              ? "Share your dates, cities, interests and travel style. We will come back with a thoughtfully paced route and clear recommendations."
              : isBooking
                ? "This is a booking request, not a payment. We will check the details with you before confirming anything."
                : "Use this form for general questions, partnerships, support or anything else you would like to discuss."}
          </p>
          <div className="office-card">
            <b>Main Office</b>
            <p>Dharavi, Mumbai, 400017</p>
          </div>
        </div>
        <form className="contact-form journey-form" onSubmit={submit}>
          <h2>{title}</h2>
          <p>
            {isCustom
              ? "The more you share, the more personal your itinerary can be."
              : isBooking
                ? "Your selected tour is held below for this request."
                : "We normally reply within one business day."}
          </p>
          <label>
            Your name
            <input required placeholder="Your full name" />
          </label>
          <div className="form-row">
            <label>
              Email address
              <input required type="email" placeholder="you@example.com" />
            </label>
            <label>
              Phone or WhatsApp
              <input required type="tel" placeholder="+91 96199 52139" />
            </label>
          </div>
          {isBooking && (
            <>
              <label>
                Selected tour
                <input
                  value={tourDetails?.title || requestedTour || "Tour enquiry"}
                  readOnly
                />
              </label>
              <label>
                Tour style
                <select name="tour_style" defaultValue="shared">
                  <option value="shared">Shared tour</option>
                  <option value="private">Private tour</option>
                </select>
                <small>
                  Private tours are subject to guide and vehicle availability.
                </small>
              </label>
              {tourDetails && (
                <div className="tour-auto-fields">
                  <span>
                    <b>City</b>
                    {tourDetails.city}
                  </span>
                  <span>
                    <b>Duration</b>
                    {tourDetails.duration}
                  </span>
                  <span>
                    <b>Capacity</b>Up to {tourDetails.capacity} guests
                  </span>
                  <span>
                    <b>Guide</b>
                    {tourDetails.guide_name || "Local guide"}
                  </span>
                </div>
              )}
              <div className="form-row">
                <label>
                  Preferred date
                  <input required type="date" />
                </label>
                <label>
                  Number of travellers
                  <select defaultValue="2">
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3">3 travellers</option>
                    <option value="4">4 travellers</option>
                    <option value="5">5 travellers</option>
                    <option value="6">6 travellers</option>
                  </select>
                </label>
              </div>
              <label>
                Anything we should know?
                <textarea
                  rows="4"
                  placeholder="Accessibility needs, celebration plans, questions or other details..."
                />
              </label>
            </>
          )}
          {isCustom && (
            <>
              <label>
                Places you would like to visit
                <input
                  required
                  placeholder="e.g. Mumbai, Delhi, Jaipur, Kerala"
                />
              </label>
              <div className="form-row">
                <label>
                  Approximate start date
                  <input required type="date" />
                </label>
                <label>
                  Trip length
                  <select defaultValue="">
                    <option value="" disabled>
                      Select duration
                    </option>
                    <option>3–5 days</option>
                    <option>6–8 days</option>
                    <option>9–14 days</option>
                    <option>15+ days</option>
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  Number of travellers
                  <select defaultValue="2">
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3-5">3–5 travellers</option>
                    <option value="6+">6+ travellers</option>
                  </select>
                </label>
                <label>
                  Budget per person
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option>Under ₹25,000</option>
                    <option>₹25,000–₹50,000</option>
                    <option>₹50,000–₹1,00,000</option>
                    <option>₹1,00,000+</option>
                  </select>
                </label>
              </div>
              <label>
                What would make this trip special?
                <textarea
                  required
                  rows="5"
                  placeholder="Your interests, preferred pace, stay style, food preferences and any must-see experiences..."
                />
              </label>
            </>
          )}
          {!isBooking && !isCustom && (
            <>
              <label>
                Subject
                <input required placeholder="How can we help?" />
              </label>
              <label>
                Your message
                <textarea
                  required
                  rows="6"
                  placeholder="Tell us what you have in mind..."
                />
              </label>
            </>
          )}
          <button className="primary-button" type="submit">
            {buttonText}
          </button>
          {sent && <p className="success">{successMessage}</p>}
        </form>
      </section>
    </main>
  );
}

function ContactFlowV2({ session }) {
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tourDetails, setTourDetails] = useState(null);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [bookingContact, setBookingContact] = useState({ name: "", email: "", phone: "" });
  const [paying, setPaying] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [completedPaymentAmount, setCompletedPaymentAmount] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const paymentVerificationInProgress = useRef(false);
  const query = new URLSearchParams(window.location.search);
  const requestedTour = query.get("tour") || "";
  const intent = query.get("intent") || "contact";
  const isCustom = intent === "custom";
  const isBooking = intent === "book" || Boolean(requestedTour);
  const title = isCustom
    ? "Plan Your Trip"
    : isBooking
      ? "Book Your Tour"
      : "Contact Our Team";
  const customerToken =
    session?.token || sessionStorage.getItem("nomad_user_token");
  const { quote: paymentQuote, formattedAmount: paymentAmount, quoteError, refreshQuote } = usePaymentQuote({
    apiBaseUrl, token: customerToken, booking: createdBooking, enabled: !paymentComplete && !paying,
  });
  useEffect(() => {
    if (!isBooking || !requestedTour) return;
    fetch(
      `${apiBaseUrl}/api/tours?search=${encodeURIComponent(requestedTour)}&page_size=20`,
    )
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok)
          throw new Error(formatApiError(body.detail, "Unable to load this tour."));
        setTourDetails(
          body.items?.find((item) => item.title === requestedTour) ||
            body.items?.[0] ||
            null,
        );
      })
      .catch(() => setTourDetails(null));
  }, [isBooking, requestedTour]);
  useEffect(() => {
    if ((!isBooking && !isCustom) || !customerToken) return;
    fetch(`${apiBaseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${customerToken}` },
    })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok)
          throw new Error(
            formatApiError(body.detail, "Unable to load your profile details."),
          );
        const form = document.querySelector(".journey-form");
        if (!form) return;
        form.elements.name.value = body.name || "";
        form.elements.email.value = body.email || "";
        form.elements.phone.value = body.phone || "";
      })
      .catch((error) => setStatus(error.message));
  }, [customerToken, isBooking, isCustom]);
  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (isBooking) {
      if (!customerToken) {
        setStatus("Please sign in before creating a booking.");
        setSubmitting(false);
        return;
      }
      if (!tourDetails?.id) {
        setStatus(
          "Tour details are still loading. Please try again in a moment.",
        );
        setSubmitting(false);
        return;
      }
      try {
        const durationOptionId = values.duration_option_id ||
          getTourDurationOptions(tourDetails)[0]?.id ||
          "default";
        const durationOption = getTourDurationOption(tourDetails, durationOptionId);
        const bookingMode = values.booking_mode ||
          getTourBookingPrices(tourDetails, durationOptionId).availableModes[0] ||
          "Shared";
        const specialRequests = [
          durationOption?.duration && `Duration: ${durationOption.duration}`,
          `Tour style: ${bookingMode}`,
          values.message?.trim(),
        ]
          .filter(Boolean)
          .join("\n");
        const response = await fetch(`${apiBaseUrl}/api/bookings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${customerToken}`,
            "Idempotency-Key": crypto.randomUUID(),
          },
          body: JSON.stringify({
            tour_id: tourDetails.id,
            travel_date: values.date,
            travellers: Number(values.travellers),
            booking_mode: bookingMode,
            duration_option_id: durationOptionId,
            contact_phone: values.phone,
            special_requests: specialRequests,
          }),
        });
        const booking = await response.json();
        if (!response.ok)
          throw new Error(
            formatApiError(booking.detail, "Unable to create your booking."),
          );
        setCreatedBooking(booking);
        setBookingContact({ name: String(values.name || ""), email: String(values.email || ""), phone: String(values.phone || "") });
        setTermsAccepted(false);
        setSubmitting(false);
      } catch (error) {
        setStatus(error.message);
        setSubmitting(false);
      }
      return;
    }
    const payload = isCustom
      ? {
          name: values.name,
          email: values.email,
          phone: values.phone,
          destinations: values.destinations,
          start_date: values.start_date || null,
          duration: values.duration,
          travellers: values.travellers,
          budget: values.budget,
          interests: values.interests,
        }
      : {
          name: values.name,
          email: values.email,
          phone: values.phone,
          subject: values.subject,
          message: values.message,
        };
    try {
      const response = await fetch(
        `${apiBaseUrl}${isCustom ? "/api/custom-journeys" : "/api/contact-enquiries"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to send your request."),
        );
      setSent(true);
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSubmitting(false);
    }
  };
  const startRazorpayCheckout = async () => {
    if (!createdBooking?.id) return;
    if (!termsAccepted) {
      setStatus("Please accept the Payment Terms & Conditions before paying.");
      return;
    }
    setPaying(true);
    setStatus("");
    paymentVerificationInProgress.current = false;
    try {
      if (!window.Razorpay) {
        throw new Error("The Razorpay checkout could not be loaded. Please refresh and try again.");
      }
      const orderResponse = await fetch(`${apiBaseUrl}/api/create-order`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${customerToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentOrderDetails(createdBooking.id, paymentQuote)),
      });
      const order = await orderResponse.json().catch(() => ({}));
      if (!orderResponse.ok) {
        throw new Error(
          formatApiError(order.detail, "Unable to start the Razorpay payment."),
        );
      }
      const checkout = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Nomad Wanderers",
        description: `${createdBooking.tour_title} · Booking #${createdBooking.id}`,
        order_id: order.order_id,
        prefill: { name: bookingContact.name, email: bookingContact.email, contact: bookingContact.phone },
        handler: async (payment) => {
          paymentVerificationInProgress.current = true;
          try {
            const verificationResponse = await fetch(`${apiBaseUrl}/api/verify-payment`, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${customerToken}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payment),
            });
            const verification = await verificationResponse.json().catch(() => ({}));
            if (!verificationResponse.ok || !verification.success) {
              throw new Error(
                formatApiError(
                  verification.detail,
                  "Payment could not be verified. Please contact us before trying again.",
                ),
              );
            }
            setCreatedBooking(verification.booking);
            setCompletedPaymentAmount(formatPaymentAmount(order.amount, order.currency));
            setPaymentComplete(true);
          } catch (error) {
            setStatus(error.message);
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            if (!paymentVerificationInProgress.current) setPaying(false);
          },
        },
        theme: { color: "#1f6b50" },
      });
      checkout.on("payment.failed", (response) => {
        setPaying(false);
        setStatus(
          response?.error?.description || "The payment was not completed. Please try again.",
        );
      });
      checkout.open();
    } catch (error) {
      setStatus(error.message);
      setPaying(false);
    }
  };
  if (isBooking) {
    return (
      <BookingExperiencePage
        tour={tourDetails}
        requestedTour={requestedTour}
        onSubmit={submit}
        status={status}
        submitting={submitting}
        booking={createdBooking}
        paymentQuote={paymentQuote}
        paymentAmount={paymentComplete ? completedPaymentAmount : paymentAmount}
        quoteError={quoteError}
        refreshPaymentQuote={refreshQuote}
        paying={paying}
        paymentComplete={paymentComplete}
        onPay={startRazorpayCheckout}
        termsAccepted={termsAccepted}
        onTermsAcceptedChange={setTermsAccepted}
      />
    );
  }
  return (
    <main className="top-space">
      <Hero
        image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2000&q=85"
        className="contact-hero"
      >
        <div className="hero-content center">
          <Eyebrow>
            {isCustom
              ? "Tailored travel"
              : isBooking
                ? "Tour booking"
                : "Get in touch"}
          </Eyebrow>
          <h1>{title}</h1>
          <p>
            {isCustom
              ? "Tell us how you like to travel and we will create a considered India itinerary around you."
              : isBooking
                ? "Share your preferred date and group size. Our team will confirm availability and the next steps."
                : "Questions, ideas, or a quick hello — send us a message and our local team will be glad to help."}
          </p>
          <div className="contact-links">
            <a href="https://wa.me/919619952139">◉ Chat on WhatsApp</a>
            <a href="tel:+919619952139">☎ +91 96199 52139</a>
            <a href="mailto:wanderersnomad@gmail.com">
              ✉ wanderersnomad@gmail.com
            </a>
          </div>
        </div>
      </Hero>
      <section className="section contact-grid">
        <div>
          <Eyebrow>
            {isCustom
              ? "Your trip, your way"
              : isBooking
                ? "A few final details"
                : "We are here"}
          </Eyebrow>
          <h2>
            {isCustom
              ? "A journey built around you."
              : isBooking
                ? "Reserve your place with confidence."
                : "How can we help?"}
          </h2>
          <p className="lead">
            {isCustom
              ? "Share your dates, cities, interests and travel style. We will return with a thoughtfully paced route and clear recommendations."
              : isBooking
                ? "This is a booking request, not a payment. We will check the details with you before confirming anything."
                : "Use this form for general questions, partnerships, support or anything else you would like to discuss."}
          </p>
          {isBooking && (
            <BookingTourSummary
              tour={tourDetails}
              requestedTour={requestedTour}
            />
          )}
          <div className="office-card">
            <b>Main Office</b>
            <p>Dharavi, Mumbai, 400017</p>
          </div>
        </div>
        <form className="contact-form journey-form" onSubmit={submit}>
          <h2>{title}</h2>
          <p>
            {isCustom
              ? "The more you share, the more personal your itinerary can be."
              : isBooking
                ? "Your selected tour is included in this request."
                : "We normally reply within one business day."}
          </p>
          <label>
            Your name
            <input name="name" required placeholder="Your full name" />
          </label>
          <div className="form-row">
            <label>
              Email address
              <input
                name="email"
                required
                type="email"
                placeholder="you@example.com"
              />
            </label>
            <label>
              Phone or WhatsApp
              <input
                name="phone"
                required
                type="tel"
                placeholder="+91 96199 52139"
              />
            </label>
          </div>
          {isBooking && (
            <>
              <label>
                Selected tour
                <input
                  value={tourDetails?.title || requestedTour || "Tour enquiry"}
                  readOnly
                />
              </label>
              <label>
                Tour style
                <select name="tour_style" defaultValue="shared">
                  <option value="shared">Shared tour</option>
                  <option value="private">Private tour</option>
                </select>
                <small>
                  Private tours are subject to guide and vehicle availability.
                </small>
              </label>
              {tourDetails && (
                <div className="tour-auto-fields">
                  <span>
                    <b>City</b>
                    {tourDetails.city}
                  </span>
                  <span>
                    <b>Duration</b>
                    {tourDetails.duration}
                  </span>
                  <span>
                    <b>Capacity</b>Up to {tourDetails.capacity} guests
                  </span>
                  <span>
                    <b>Guide</b>
                    {tourDetails.guide_name || "Local guide"}
                  </span>
                </div>
              )}
              <div className="form-row">
                <label>
                  Preferred date
                  <input name="date" required type="date" />
                </label>
                <label>
                  Number of travellers
                  <select name="travellers" defaultValue="2">
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3">3 travellers</option>
                    <option value="4">4 travellers</option>
                    <option value="5">5 travellers</option>
                    <option value="6">6 travellers</option>
                    <option value="7">7 travellers</option>
                    <option value="8">8 travellers</option>
                  </select>
                </label>
              </div>
              <label>
                Anything we should know?
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Accessibility needs, celebration plans, questions or other details..."
                />
              </label>
            </>
          )}
          {isCustom && (
            <>
              <label>
                Places you would like to visit
                <input
                  name="destinations"
                  required
                  placeholder="e.g. Mumbai, Delhi, Jaipur, Kerala"
                />
              </label>
              <div className="form-row">
                <label>
                  Approximate start date
                  <input name="start_date" type="date" />
                </label>
                <label>
                  Trip length
                  <select name="duration" required defaultValue="">
                    <option value="" disabled>
                      Select duration
                    </option>
                    <option>3–5 days</option>
                    <option>6–8 days</option>
                    <option>9–14 days</option>
                    <option>15+ days</option>
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  Number of travellers
                  <select name="travellers" defaultValue="2">
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3-5">3–5 travellers</option>
                    <option value="6+">6+ travellers</option>
                  </select>
                </label>
                <label>
                  Budget per person
                  <select name="budget" required defaultValue="">
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option>Under ₹25,000</option>
                    <option>₹25,000–₹50,000</option>
                    <option>₹50,000–₹1,00,000</option>
                    <option>₹1,00,000+</option>
                  </select>
                </label>
              </div>
              <label>
                What would make this trip special?
                <textarea
                  name="interests"
                  required
                  rows="5"
                  placeholder="Your interests, preferred pace, stay style, food preferences and must-see experiences..."
                />
              </label>
            </>
          )}
          {!isBooking && !isCustom && (
            <>
              <label>
                Subject
                <input name="subject" required placeholder="How can we help?" />
              </label>
              <label>
                Your message
                <textarea
                  name="message"
                  required
                  rows="6"
                  placeholder="Tell us what you have in mind..."
                />
              </label>
            </>
          )}
          <button
            className="primary-button"
            type="submit"
            disabled={submitting}
          >
            {submitting
              ? "Sending…"
              : isCustom
                ? "Send Journey Request →"
                : isBooking
                  ? "Book this tour →"
                  : "Send Message →"}
          </button>
          {sent && (
            <p className="success">Thank you! We have received your request.</p>
          )}
          {status && <p className="admin-status">{status}</p>}
        </form>
      </section>
    </main>
  );
}

function BookingExperiencePage({
  tour,
  requestedTour,
  onSubmit,
  status,
  submitting,
  booking,
  paymentQuote,
  paymentAmount,
  quoteError,
  refreshPaymentQuote,
  paying = false,
  paymentComplete = false,
  onPay,
  termsAccepted = false,
  onTermsAcceptedChange,
}) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [travellers, setTravellers] = useState(2);
  const durationOptions = getTourDurationOptions(tour);
  const durationOptionIdsKey = durationOptions.map((option) => option.id).join(",");
  const [durationOptionId, setDurationOptionId] = useState(
    () => durationOptions[0]?.id || "default",
  );
  const selectedDurationOption = getTourDurationOption(tour, durationOptionId);
  const bookingPrices = getTourBookingPrices(tour, durationOptionId);
  const availableBookingModes = bookingPrices.availableModes;
  const bookingModeLabel = availableBookingModes.join(" & ") || tour?.mode;
  const availableBookingModesKey = availableBookingModes.join(",");
  const [bookingMode, setBookingMode] = useState(
    () => availableBookingModes[0] || "Shared",
  );
  const pricingTiers = getTourVariantTiers(bookingPrices, bookingMode);
  const travellerOptions = pricingTiers.length
    ? pricingTiers.map((tier) => tier.travellers)
    : Array.from(
        { length: Math.min(Math.max(Number(tour?.capacity) || 6, 6), 20) },
        (_, index) => index + 1,
      );
  const travellerOptionsKey = travellerOptions.join(",");
  const price = getTourBookingPrice(bookingPrices, bookingMode, travellers);
  const total = price * travellers;
  const highlights = normalizeTourHighlights(tour?.highlights);
  useEffect(() => {
    const optionIds = durationOptionIdsKey
      ? durationOptionIdsKey.split(",")
      : [];
    if (!optionIds.includes(durationOptionId)) {
      setDurationOptionId(optionIds[0] || "default");
    }
  }, [durationOptionId, durationOptionIdsKey]);
  useEffect(() => {
    const modes = availableBookingModesKey ? availableBookingModesKey.split(",") : ["Shared"];
    if (!modes.includes(bookingMode)) setBookingMode(modes[0]);
  }, [availableBookingModesKey, bookingMode]);
  useEffect(() => {
    const options = travellerOptionsKey
      ? travellerOptionsKey.split(",").map(Number)
      : [1];
    if (!options.includes(travellers)) {
      setTravellers(options[0]);
    }
  }, [travellerOptionsKey, travellers]);

  return (
    <main className="top-space booking-experience-shell">
      <section className="section booking-experience-page">
        <div className="booking-experience-content">
          {!tour ? (
            <article className="booking-tour-loading">
              <span className="material-symbols-outlined">hourglass_top</span>
              <div>
                <Eyebrow>Your selected experience</Eyebrow>
                <h1>Loading tour details</h1>
                <p>We are preparing {requestedTour || "your selected tour"}.</p>
              </div>
            </article>
          ) : (
            <>
              <article className="booking-hero-card">
                <img src={tour.image_url} alt="" />
                <div className="booking-hero-overlay">
                  <span>{tour.city}</span>
                  <span>{formatTripType(tour.trip_type)}</span>
                </div>
              </article>
              <header className="booking-tour-intro">
                <Eyebrow>Selected experience</Eyebrow>
                <h1>{tour.title}</h1>
                <div className="booking-social-proof">
                  <span aria-label="Guest-loved experience score">★★★★★</span>
                  <b>4.9</b>
                  <span>Guest-loved experience</span>
                </div>
                <p className={descriptionExpanded ? "booking-full-description expanded" : "booking-full-description"}>
                  {tour.description}
                </p>
                {tour.description?.length > 220 && (
                  <button
                    className="booking-read-more"
                    type="button"
                    onClick={() => setDescriptionExpanded((current) => !current)}
                  >
                    {descriptionExpanded ? "Show less" : "Read more about this tour"}
                  </button>
                )}
                <div className="booking-facts">
                  <span><i className="material-symbols-outlined">schedule</i>{selectedDurationOption?.duration || tour.duration}</span>
                  <span><i className="material-symbols-outlined">directions_walk</i>{bookingModeLabel}</span>
                  <span><i className="material-symbols-outlined">group</i>Up to {tour.capacity} guests</span>
                  <span><i className="material-symbols-outlined">person_pin_circle</i>{tour.guide_name || "Local expert guide"}</span>
                </div>
              </header>
              <section className="booking-details-card">
                <div className="booking-section-heading">
                  <Eyebrow>What you will experience</Eyebrow>
                  <h2>Thoughtful moments, led by a local.</h2>
                </div>
                <div className="booking-itinerary-list">
                  {highlights.map((highlight, index) => (
                    <div className="booking-itinerary-item" key={`${highlight.title}-${index}`}>
                      <b>{String(index + 1).padStart(2, "0")}</b>
                      <p><strong>{highlight.title}</strong>{highlight.description && <span>{highlight.description}</span>}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="booking-assurance-card">
                <div><i className="material-symbols-outlined">verified</i><span><b>Request first</b> We confirm availability before any payment.</span></div>
                <div><i className="material-symbols-outlined">support_agent</i><span><b>Local support</b> Our team is here to help with your plans.</span></div>
              </section>
            </>
          )}
        </div>
        <aside className="booking-reservation-card">
          <Eyebrow>Reserve your place</Eyebrow>
          <h2>{booking ? (paymentComplete ? "Payment confirmed" : "Complete payment") : "Book this experience"}</h2>
          <p className="booking-card-copy">
            {booking
              ? paymentComplete
                ? "Your Razorpay payment was verified and your booking is confirmed."
                : `Booking #${booking.id} is ready for secure payment.`
              : "Choose your preferences. We will confirm the final availability with you."}
          </p>
          {booking ? (
            <div className="booking-payment-step">
              <div className="booking-price-summary">
                <span>Booking #{booking.id}</span>
                <b>{paymentComplete || paymentQuote ? paymentAmount : quoteError ? "Payment amount unavailable" : "Preparing payment amount…"}</b>
                <small>Secure checkout powered by Razorpay.</small>
              </div>
              {!paymentComplete && (
                <>
                  <PaymentTermsAcceptance
                    accepted={termsAccepted}
                    onChange={onTermsAcceptedChange}
                    disabled={paying}
                  />
                  <PaymentQuoteStatus error={quoteError} onRetry={refreshPaymentQuote} />
                  <button className="primary-button" type="button" disabled={paying || !termsAccepted || !paymentQuote} onClick={onPay}>
                    {paying ? "Opening secure checkout…" : paymentQuote ? `Pay ${paymentAmount} with Razorpay` : quoteError ? "Payment amount unavailable" : "Preparing payment amount…"}
                  </button>
                </>
              )}
              {status && <p className="admin-status">{status}</p>}
            </div>
          ) : (
          <form className="journey-form booking-reservation-form" onSubmit={onSubmit}>
            <label>Selected tour<input value={tour?.title || requestedTour || "Tour enquiry"} readOnly /></label>
            {durationOptions.length > 1 ? (
              <div className="booking-duration-picker">
                <span>Choose a duration</span>
                <div>
                  {durationOptions.map((option) => (
                    <label className={durationOptionId === option.id ? "selected" : ""} key={option.id}>
                      <input name="duration_option_id" type="radio" value={option.id} checked={durationOptionId === option.id} onChange={() => setDurationOptionId(option.id)} />
                      <b>{option.duration}</b>
                    </label>
                  ))}
                </div>
              </div>
            ) : (
              <input name="duration_option_id" type="hidden" value={selectedDurationOption?.id || "default"} />
            )}
            {availableBookingModes.length > 1 ? (
              <div className="booking-style-picker">
                <span>How would you like to travel?</span>
                <div>
                  {availableBookingModes.map((option) => (
                      <label key={option}><input name="booking_mode" type="radio" value={option} checked={bookingMode === option} onChange={() => setBookingMode(option)} /><b>{option} tour</b><small>{option === "Shared" ? "Join fellow travellers" : option === "Private" ? "Just your group" : `Pricing for ${option.toLowerCase()}`}</small></label>
                  ))}
                </div>
              </div>
            ) : (
              <input name="booking_mode" type="hidden" value={bookingMode} />
            )}
            <div className="form-row">
              <label>Preferred date<input name="date" required type="date" /></label>
              <label>Travellers<select name="travellers" value={travellers} onChange={(event) => setTravellers(Number(event.target.value))}>{travellerOptions.map((count) => <option value={count} key={count}>{count} {count === 1 ? "traveller" : "travellers"}</option>)}</select></label>
            </div>
            <label>Your name<input name="name" required placeholder="Your full name" /></label>
            <div className="form-row">
              <label>Email address<input name="email" required type="email" placeholder="you@example.com" /></label>
              <label>Phone or WhatsApp<input name="phone" required type="tel" placeholder="+91 96199 52139" /></label>
            </div>
            <label>Anything we should know?<textarea name="message" rows="3" placeholder="Accessibility needs, celebration plans, or questions..." /></label>
            <div className="booking-price-summary"><span>From <Money amount={price} /> × {travellers}</span><b><Money amount={total} /></b><CurrencyPaymentNote /><small>Final amount is confirmed with availability.</small></div>
            <button className="primary-button" type="submit" disabled={submitting || !tour}>{submitting ? "Booking tour…" : "Book this tour →"}</button>
            {status && <p className="admin-status">{status}</p>}
          </form>
          )}
        </aside>
      </section>
    </main>
  );
}

function BookingTourSummary({ tour, requestedTour }) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  if (!tour)
    return (
      <article className="booking-tour-preview loading">
        <span className="material-symbols-outlined">hourglass_top</span>
        <p>Loading {requestedTour || "selected tour"} details...</p>
      </article>
    );
  return (
    <article className="booking-tour-preview">
      <img src={tour.image_url} alt="" />
      <span className="eyebrow">Your selected experience</span>
      <h3>{tour.title}</h3>
      <p
        className={
          descriptionExpanded
            ? "booking-description expanded"
            : "booking-description"
        }
      >
        {tour.description}
      </p>
      {tour.description.length > 220 && (
        <button
          className="booking-read-more"
          type="button"
          onClick={() => setDescriptionExpanded((current) => !current)}
        >
          {descriptionExpanded ? "Show less" : "Read more about this tour"}
        </button>
      )}
      <div className="booking-rating">
        <span>★★★★★</span>
        <b>4.9</b>
        <small> Guest-loved experience</small>
      </div>
      <p className="booking-preview-meta">
        <b>{tour.city}</b> · {tour.duration} · ₹
        {Number(tour.price).toLocaleString("en-IN")} / person
      </p>
      <div className="booking-preview-highlights">
        {tour.highlights?.slice(0, 4).map((item) => (
          <span key={item}>✓ {item}</span>
        ))}
      </div>
    </article>
  );
}

function AdminDashboardV2({
  session,
  onCarouselSaved = () => {},
  onSessionExpired,
  onManageTeam,
  onTourSaved,
  onTourDeleted,
}) {
  const [activeTab, setActiveTab] = useState("tours");
  const [blogEditorKey, setBlogEditorKey] = useState(0);
  const [tours, setTours] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [homeEnabledReviewCount, setHomeEnabledReviewCount] = useState(0);
  const [report, setReport] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [carouselTours, setCarouselTours] = useState([]);
  const [selectedCarouselIds, setSelectedCarouselIds] = useState([]);
  const [savingCarousel, setSavingCarousel] = useState(false);
  const [totals, setTotals] = useState({
    tours: 0,
    enquiries: 0,
    journeys: 0,
    bookings: 0,
    reviews: 0,
    blogs: 0,
    carousel: 0,
    reports: 0,
  });
  const [screen, setScreen] = useState("list");
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedTourIds, setSelectedTourIds] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const headers = { Authorization: `Bearer ${session.token}` };
  const pageSize = 6;
  const loadDashboard = async () => {
    setLoading(true);
    setStatus("");
    try {
      const parameters = new URLSearchParams({
        page: String(page),
        page_size: String(pageSize),
      });
      if (search.trim()) parameters.set("search", search.trim());
      const paths = [
        "/api/admin/tours",
        "/api/admin/contact-enquiries",
        "/api/admin/custom-journeys",
      ].map((path) => `${path}?${parameters}`);
      paths.push("/api/staff/bookings");
      paths.push("/api/admin/reports");
      paths.push("/api/admin/me");
      paths.push("/api/admin/carousel");
      paths.push(`/api/admin/reviews?${parameters}`);
      paths.push("/api/admin/blogs");
      const responses = await Promise.all(
        paths.map((path) => fetch(`${apiBaseUrl}${path}`, { headers })),
      );
      const bodies = await Promise.all(
        responses.map((response) => response.json()),
      );
      if (responses.some((response) => response.status === 401)) {
        onSessionExpired();
        return;
      }
      if (responses.some((response) => !response.ok))
        throw new Error(
          formatApiError(
            bodies.find((body) => body.detail)?.detail,
            "Unable to load the dashboard.",
          ),
        );
      setTours(bodies[0].items);
      setEnquiries(bodies[1].items);
      setJourneys(bodies[2].items);
      setBookings(bodies[3]);
      setReport(bodies[4]);
      setAdminProfile(bodies[5]);
      setCarouselTours(bodies[6].tours || []);
      setSelectedCarouselIds(bodies[6].tour_ids || []);
      setReviews(bodies[7].items || []);
      setHomeEnabledReviewCount(bodies[7].home_enabled_count || 0);
      setBlogs(bodies[8] || []);
      setTotals({
        tours: bodies[0].total,
        enquiries: bodies[1].total,
        journeys: bodies[2].total,
        bookings: bodies[3].length,
        reviews: bodies[7].total,
        blogs: (bodies[8] || []).length,
        reports: 1,
        carousel: (bodies[6].tour_ids || []).length,
      });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadDashboard();
  }, [page, search, activeTab]);
  useEffect(() => {
    setPage(1);
  }, [activeTab, search]);
  const recordsByTab = {
    tours,
    enquiries,
    journeys,
    bookings,
    reviews,
    blogs,
    carousel: carouselTours,
    reports: report ? [report] : [],
  };
  const currentRecords = recordsByTab[activeTab];
  const totalItems = totals[activeTab];
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRecords =
    activeTab === "bookings"
      ? currentRecords.slice(
          (currentPage - 1) * pageSize,
          currentPage * pageSize,
        )
      : currentRecords;
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setPage(1);
  };
  const toggleCarouselTour = (tourId) => {
    setSelectedCarouselIds((current) => {
      if (current.includes(tourId)) return current.filter((id) => id !== tourId);
      if (current.length >= 5) return current;
      return [...current, tourId];
    });
  };
  const saveCarousel = async () => {
    if (selectedCarouselIds.length !== 5) {
      setStatus("Select exactly 5 published tours for the home carousel.");
      return;
    }
    setSavingCarousel(true);
    setStatus("");
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/carousel`, {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ tour_ids: selectedCarouselIds }),
      });
      const body = await response.json().catch(() => ({}));
      if (response.status === 401) {
        onSessionExpired();
        return;
      }
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to save carousel tours."),
        );
      setCarouselTours(body.tours || []);
      setSelectedCarouselIds(body.tour_ids || []);
      const toursById = new Map((body.tours || []).map((tour) => [tour.id, tour]));
      onCarouselSaved((body.tour_ids || []).map((id) => toursById.get(id)).filter(Boolean));
      setStatus("Home carousel tours updated successfully.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSavingCarousel(false);
    }
  };
  const saved = (tour) => {
    setTours((current) => [
      tour,
      ...current.filter((item) => item.id !== tour.id),
    ]);
    onTourSaved(tour);
    setScreen("list");
    setSelectedTour(null);
  };
  const removeTour = async (tour) => {
    if (!window.confirm(`Delete “${tour.title}”? This cannot be undone.`))
      return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours/${tour.id}`, {
        method: "DELETE",
        headers,
      });
      if (!response.ok) throw new Error("Unable to delete the tour.");
      setTours((current) => current.filter((item) => item.id !== tour.id));
      setSelectedTourIds((current) => current.filter((id) => id !== tour.id));
      setSelectedCarouselIds((current) => current.filter((id) => id !== tour.id));
      onTourDeleted(tour.id);
    } catch (error) {
      setStatus(error.message);
    }
  };
  const toggleTourSelection = (tourId) => {
    setSelectedTourIds((current) =>
      current.includes(tourId)
        ? current.filter((id) => id !== tourId)
        : [...current, tourId],
    );
  };
  const toggleAllVisibleTours = () => {
    const visibleIds = pageRecords.map((tour) => tour.id);
    const allSelected = visibleIds.every((id) => selectedTourIds.includes(id));
    setSelectedTourIds((current) =>
      allSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  };
  const removeSelectedTours = async () => {
    if (!selectedTourIds.length) return;
    if (!window.confirm(`Permanently delete ${selectedTourIds.length} selected tour(s)? This cannot be undone.`)) return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours`, {
        method: "DELETE",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ tour_ids: selectedTourIds }),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to delete selected tours."),
        );
      setTours((current) => current.filter((tour) => !selectedTourIds.includes(tour.id)));
      selectedTourIds.forEach(onTourDeleted);
      setSelectedTourIds([]);
      await loadDashboard();
      setStatus(`${body.deleted} tour(s) permanently deleted.`);
    } catch (error) {
      setStatus(error.message);
    }
  };
  const updateBooking = async (booking, changes) => {
    try {
      const response = await fetch(
        `${apiBaseUrl}/api/staff/bookings/${booking.id}`,
        {
          method: "PATCH",
          headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify(changes),
        },
      );
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to update booking."),
        );
      setBookings((current) =>
        current.map((item) => (item.id === body.id ? body : item)),
      );
    } catch (error) {
      setStatus(error.message);
    }
  };
  const toggleReviewHome = async (review, enabled) => {
    setStatus("");
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/reviews/${review.id}/home`, {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ enabled }),
      });
      const body = await response.json();
      if (response.status === 401) {
        onSessionExpired();
        return;
      }
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to update the home review."));
      setReviews((current) => current.map((item) => item.id === body.id ? body : item));
      setHomeEnabledReviewCount((current) => current + (enabled ? 1 : -1));
      setStatus(enabled ? "Review added to Traveller stories." : "Review removed from Traveller stories.");
    } catch (error) {
      setStatus(error.message);
    }
  };
  if (screen !== "list")
    return (
      <TourEditorV2
        tour={selectedTour}
        session={session}
        onCancel={() => {
          setScreen("list");
          setSelectedTour(null);
        }}
        onSaved={saved}
      />
    );
  const tabs = [
    ["tours", "Tours", totals.tours],
    ["carousel", "Home carousel", selectedCarouselIds.length],
    ["bookings", "Bookings", totals.bookings],
    ["enquiries", "Enquiries", totals.enquiries],
    ["journeys", "Custom journeys", totals.journeys],
    ["reviews", "Reviews", totals.reviews],
    ["blogs", "Blogs", totals.blogs],
    ["reports", "Reports", null],
  ];
  const emptyLabel =
    activeTab === "tours"
      ? "tours"
      : activeTab === "bookings"
        ? "bookings"
        : activeTab === "enquiries"
        ? "contact enquiries"
        : activeTab === "journeys"
          ? "custom journeys"
          : activeTab === "carousel"
            ? "home carousel tours"
            : activeTab === "reviews"
              ? "reviews"
              : activeTab === "blogs"
                ? "blogs"
              : "report data";
  return (
    <main className="top-space">
      <section className="section admin-dashboard">
        <div className="admin-heading">
          <div>
            <Eyebrow>Private management</Eyebrow>
            <h1>Welcome back, {adminProfile?.name || "Administrator"}.</h1>
            <p className="lead">
              Manage tours, bookings, payments, traveller requests, staff
              access, and operational reporting from one place.
            </p>
          </div>
          <div className="admin-card-actions">
            <button onClick={onManageTeam}>Team access</button>
            <button
              className="admin-multi-day-button"
              onClick={() => {
                setActiveTab("blogs");
                setSearch("");
                setPage(1);
                setBlogEditorKey((current) => current + 1);
              }}
            >
              Add a blog →
            </button>
            {activeTab === "tours" && (
              <button
                className="admin-multi-day-button"
                onClick={() => setScreen("create-multi-day")}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  route
                </span>
                Add multi-day tour
              </button>
            )}
            {activeTab === "tours" && (
              <button
                className="primary-button"
                onClick={() => setScreen("create")}
              >
                Add a tour →
              </button>
            )}
          </div>
        </div>
        <div className="admin-tabs">
          {tabs.map(([id, label, count]) => (
            <button
              key={id}
              className={activeTab === id ? "active" : ""}
              onClick={() => changeTab(id)}
            >
              {label}
              {count !== null && <span>{count}</span>}
            </button>
          ))}
        </div>
        {status && <p className="admin-status">{status}</p>}
        {loading ? (
          <p className="lead">Loading dashboard...</p>
        ) : (
          <>
            {activeTab !== "reports" && activeTab !== "carousel" && activeTab !== "blogs" && (
              <AdminCollectionToolbar
                value={search}
                onChange={setSearch}
                label={tabs.find(([id]) => id === activeTab)?.[1]}
                count={totalItems}
              />
            )}
            <div className="admin-collection-content">
              {activeTab === "blogs" ? (
                <AdminBlogPanel key={blogEditorKey} blogs={blogs} headers={headers} onChanged={setBlogs} />
              ) : activeTab === "carousel" ? (
                <AdminCarouselPanel
                  tours={carouselTours}
                  selectedIds={selectedCarouselIds}
                  onToggle={toggleCarouselTour}
                  onSave={saveCarousel}
                  saving={savingCarousel}
                />
              ) : pageRecords.length ? (
                activeTab === "tours" ? (
                  <>
                    <div className="admin-bulk-actions">
                      <label><input type="checkbox" checked={pageRecords.every((tour) => selectedTourIds.includes(tour.id))} onChange={toggleAllVisibleTours} /> Select all on this page</label>
                      <span>{selectedTourIds.length} selected</span>
                      <button className="delete-button" disabled={!selectedTourIds.length} onClick={removeSelectedTours}>Delete selected permanently</button>
                    </div>
                    <div className="admin-tour-grid">
                    {pageRecords.map((tour) => (
                      <article className="admin-tour-card" key={tour.id}>
                        <label className="admin-tour-select"><input type="checkbox" checked={selectedTourIds.includes(tour.id)} onChange={() => toggleTourSelection(tour.id)} aria-label={`Select ${tour.title}`} /></label>
                        <img src={tour.image_url} alt="" />
                        <div className="admin-card-copy">
                          <div>
                            <span>
                              {tour.published ? "Published" : "Draft"}
                            </span>
                            <span>{tour.mode}</span>
                            <span>{formatTripType(tour.trip_type)}</span>
                          </div>
                          <h2>{tour.title}</h2>
                          <p>
                            {tour.city} · {tour.duration} · ₹
                            {Number(tour.price).toLocaleString("en-IN")}
                          </p>
                        </div>
                        <div className="admin-card-actions">
                          <button
                            onClick={() => {
                              setSelectedTour(tour);
                              setScreen("edit");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-button"
                            onClick={() => removeTour(tour)}
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    ))}
                    </div>
                  </>
                ) : activeTab === "reports" ? (
                  <AdminReportPanel report={report} />
                ) : activeTab === "reviews" ? (
                  <AdminReviewTable
                    reviews={pageRecords}
                    homeEnabledCount={homeEnabledReviewCount}
                    onToggleHome={toggleReviewHome}
                  />
                ) : activeTab === "bookings" ? (
                  <AdminBookingList
                    bookings={pageRecords}
                    onUpdate={updateBooking}
                  />
                ) : activeTab === "enquiries" ? (
                  <AdminRequestList
                    type="enquiries"
                    items={pageRecords}
                    headers={headers}
                    onChanged={setEnquiries}
                  />
                ) : activeTab === "journeys" ? (
                  <AdminRequestList
                    type="journeys"
                    items={pageRecords}
                    headers={headers}
                    onChanged={setJourneys}
                  />
                ) : null
              ) : (
                <div className="admin-empty">
                  <h2>No {emptyLabel} found</h2>
                  <p>
                    {search
                      ? "Try another search term."
                      : `New ${emptyLabel} will appear here.`}
                  </p>
                </div>
              )}
            </div>
            {activeTab !== "reports" && activeTab !== "carousel" && activeTab !== "blogs" && (
              <AdminPagination
                page={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onChange={setPage}
              />
            )}
          </>
        )}
      </section>
    </main>
  );
}

function AdminBlogPanel({ blogs = [], headers, onChanged }) {
  const emptyForm = { title: "", description: "", image_url: "", author_name: "", published: true };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setImageFile(null);
    setStatus("");
  };
  const startEdit = (blog) => {
    setForm({ title: blog.title || "", description: blog.description || "", image_url: blog.image_url || "", author_name: blog.author_name || "", published: Boolean(blog.published) });
    setEditingId(blog.id);
    setImageFile(null);
    setStatus("");
  };
  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus("");
    try {
      let imageUrl = form.image_url.trim();
      if (imageFile) {
        const data = new FormData();
        data.append("image", imageFile);
        const upload = await fetch(`${apiBaseUrl}/api/admin/tour-images`, { method: "POST", headers, body: data });
        const uploadBody = await upload.json().catch(() => ({}));
        if (!upload.ok) throw new Error(formatApiError(uploadBody.detail, "Unable to upload the blog image."));
        imageUrl = uploadBody.image_url;
      }
      if (!imageUrl) throw new Error("Please upload a blog image.");
      const response = await fetch(`${apiBaseUrl}/api/admin/blogs${editingId ? `/${editingId}` : ""}`, {
        method: editingId ? "PUT" : "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, image_url: imageUrl }),
      });
      const blog = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(formatApiError(blog.detail, "Unable to save the blog post."));
      onChanged((current) => editingId ? current.map((item) => item.id === blog.id ? blog : item) : [blog, ...current]);
      reset();
      setStatus(editingId ? "Blog post updated." : "Blog post published.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const remove = async (blog) => {
    if (!window.confirm(`Delete “${blog.title}”? This cannot be undone.`)) return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/blogs/${blog.id}`, { method: "DELETE", headers });
      if (!response.ok) throw new Error("Unable to delete the blog post.");
      onChanged((current) => current.filter((item) => item.id !== blog.id));
      if (editingId === blog.id) reset();
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <section className="admin-blog-panel">
      <div className="admin-carousel-heading">
        <div>
          <Eyebrow>Nomad journal</Eyebrow>
          <h2>{editingId ? "Edit blog post" : "Create a blog post"}</h2>
          <p>Add a title, description, and photo. Published posts appear immediately on the public Blog page.</p>
        </div>
      </div>
      <form className="admin-blog-form" onSubmit={save}>
        <label>Blog title<input required minLength="3" maxLength="200" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} placeholder="Discover Mumbai beyond the guidebooks" /></label>
        <label>Customer name<input maxLength="120" value={form.author_name} onChange={(event) => setForm((current) => ({ ...current, author_name: event.target.value }))} placeholder="Name shown beside the blog date" /></label>
        <label>Description<textarea required minLength="10" maxLength="10000" rows="6" value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} placeholder="Write the story for travellers..." /></label>
        <label>Photo<input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] || null)} /></label>
        {(imageFile || form.image_url) && <img className="admin-blog-preview" src={imageFile ? URL.createObjectURL(imageFile) : form.image_url} alt="Blog preview" />}
        <label className="admin-blog-published"><input type="checkbox" checked={form.published} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish on the public Blog page</label>
        <div className="admin-card-actions">
          <button className="primary-button" disabled={saving}>{saving ? "Saving..." : editingId ? "Update blog" : "Create blog"}</button>
          {editingId && <button type="button" onClick={reset}>Cancel</button>}
        </div>
      </form>
      {status && <p className={status.includes("Unable") || status.includes("Please") ? "form-error" : "admin-status"}>{status}</p>}
      <div className="admin-blog-list">
        {blogs.length ? blogs.map((blog) => (
          <article className="admin-blog-item" key={blog.id}>
            <img src={blog.image_url} alt="" />
            <div><span>{blog.published ? "Published" : "Draft"}</span><h3>{blog.title}</h3><p>{blog.description}</p></div>
            <div className="admin-card-actions"><button onClick={() => startEdit(blog)}>Edit</button><button className="delete-button" onClick={() => remove(blog)}>Delete</button></div>
          </article>
        )) : <p className="lead">No blog posts yet. Create the first one above.</p>}
      </div>
    </section>
  );
}

function AdminReviewTable({ reviews = [], homeEnabledCount = 0, onToggleHome }) {
  return (
    <section className="admin-carousel-panel">
      <div className="admin-carousel-heading">
        <div>
          <Eyebrow>Traveller stories</Eyebrow>
          <h2>Manage reviews</h2>
          <p>Select up to three reviews to show under “Loved by curious travellers.” on the home page.</p>
        </div>
        <div className="admin-carousel-count">{homeEnabledCount} of 3 shown on the home page</div>
      </div>
      <div className="admin-carousel-table-wrap">
        <table className="admin-carousel-table admin-reviews-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Tour name</th>
              <th scope="col">Review heading</th>
              <th scope="col">Review point</th>
              <th scope="col">Date</th>
              <th scope="col">Source</th>
              <th scope="col">Link</th>
              <th scope="col">Rating (1–5)</th>
              <th scope="col">Guide (1–5)</th>
              <th scope="col">Meeting / pickup (1–5)</th>
              <th scope="col">Value for money (1–5)</th>
              <th scope="col">Home</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id} className={review.show_on_home ? "selected" : ""}>
                <td>{review.id}</td>
                <td>{review.name}</td>
                <td>{review.tour_name}</td>
                <td>{review.review_heading || "—"}</td>
                <td className="admin-review-point-cell">{review.review_point}</td>
                <td>{review.date || "—"}</td>
                <td>{review.source || "—"}</td>
                <td>
                  {review.link ? (
                    <a href={review.link} target="_blank" rel="noreferrer">Open link →</a>
                  ) : "—"}
                </td>
                <td>{review.rating}</td>
                <td>{review.guide_rating}</td>
                <td>{review.meeting_or_pickup_rating}</td>
                <td>{review.value_for_money_rating}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={Boolean(review.show_on_home)}
                    disabled={!review.show_on_home && homeEnabledCount >= 3}
                    onChange={(event) => onToggleHome(review, event.target.checked)}
                    aria-label={`${review.show_on_home ? "Remove" : "Show"} review ${review.id} on the home page`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AdminCarouselPanel({
  tours = [],
  selectedIds = [],
  onToggle,
  onSave,
  saving = false,
}) {
  const orderById = new Map(
    selectedIds.map((tourId, index) => [Number(tourId), index + 1]),
  );
  return (
    <section className="admin-carousel-panel">
      <div className="admin-carousel-heading">
        <div>
          <Eyebrow>Homepage spotlight</Eyebrow>
          <h2>Choose your carousel tours</h2>
          <p>
            Select exactly five published tours. They appear on the homepage
            in the order you choose. Draft tours are shown for reference and
            cannot be selected.
          </p>
        </div>
        <button
          className="primary-button"
          disabled={saving || selectedIds.length !== 5}
          onClick={onSave}
        >
          {saving ? "Saving…" : "Save carousel →"}
        </button>
      </div>
      <div className="admin-carousel-count" aria-live="polite">
        {selectedIds.length} of 5 selected
      </div>
      <div className="admin-carousel-table-wrap">
        {tours.length ? (
          <table className="admin-carousel-table">
            <thead>
              <tr>
                <th scope="col">Select</th>
                <th scope="col">Order</th>
                <th scope="col">Tour</th>
                <th scope="col">City / category</th>
                <th scope="col">Type</th>
                <th scope="col">Visibility</th>
                <th scope="col">Price</th>
              </tr>
            </thead>
            <tbody>
              {tours.map((tour) => {
                const checked = selectedIds.includes(tour.id);
                const disabled =
                  !tour.published || (!checked && selectedIds.length >= 5);
                return (
                  <tr className={checked ? "selected" : ""} key={tour.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => onToggle(tour.id)}
                        aria-label={`Add ${tour.title} to home carousel`}
                      />
                    </td>
                    <td>{orderById.get(Number(tour.id)) || "—"}</td>
                    <td>
                      <div className="admin-carousel-tour">
                        <img src={tour.image_url} alt="" />
                        <b>{tour.title}</b>
                      </div>
                    </td>
                    <td>
                      {tour.city}
                      <small>{["festival", "unique"].includes(String(tour.category).toLowerCase()) ? "Festive" : tour.category}</small>
                    </td>
                    <td>
                      {formatTripType(tour.trip_type)}
                      <small>{tour.mode}</small>
                    </td>
                    <td>{tour.published ? "Published" : "Draft"}</td>
                    <td>₹{Number(tour.price).toLocaleString("en-IN")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className="lead">No tours are available to add to the carousel.</p>
        )}
      </div>
    </section>
  );
}

function AdminReportPanel({ report }) {
  if (!report)
    return (
      <div className="admin-empty">
        <h2>Report data is loading</h2>
        <p>Please try again in a moment.</p>
      </div>
    );
  return (
    <section className="admin-report-panel">
      <div className="admin-report-heading">
        <div>
          <span className="eyebrow">Business overview</span>
          <h2>Travel operations at a glance</h2>
          <p>
            Live counts from customer accounts, bookings, and confirmations.
          </p>
        </div>
        <span className="material-symbols-outlined">insights</span>
      </div>
      <div className="admin-report-grid">
        <article>
          <span className="material-symbols-outlined">groups</span>
          <small>Travellers</small>
          <b>{report.customers}</b>
          <p>Registered customer accounts</p>
        </article>
        <article>
          <span className="material-symbols-outlined">confirmation_number</span>
          <small>Total bookings</small>
          <b>{report.bookings}</b>
          <p>All saved travel requests</p>
        </article>
        <article>
          <span className="material-symbols-outlined">verified</span>
          <small>Confirmed trips</small>
          <b>{report.confirmed_bookings}</b>
          <p>Ready for operations</p>
        </article>
        <article>
          <span className="material-symbols-outlined">payments</span>
          <small>Razorpay payments</small>
          <b>{report.razorpay_payments}</b>
          <p>Verified checkout payments</p>
        </article>
      </div>
    </section>
  );
}

function AdminCollectionToolbar({ value, onChange, label, count }) {
  const [tourView, setTourView] = useState("grid");
  const changeTourView = (nextView) => {
    setTourView(nextView);
    document
      .querySelector(".admin-dashboard")
      ?.classList.toggle("admin-tour-row-mode", nextView === "rows");
  };
  return (
    <div className="admin-collection-toolbar">
      <label>
        <span className="material-symbols-outlined">search</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={`Search ${label.toLowerCase()}...`}
          aria-label={`Search ${label}`}
        />
      </label>
      <div className="admin-toolbar-end">
        <span>
          {count} result{count === 1 ? "" : "s"}
        </span>
        {label === "Tours" && (
          <div className="admin-view-toggle" aria-label="Tour display style">
            <button
              className={tourView === "grid" ? "active" : ""}
              onClick={() => changeTourView("grid")}
              title="Card grid view"
              aria-label="Card grid view"
            >
              <span className="material-symbols-outlined">grid_view</span>
            </button>
            <button
              className={tourView === "rows" ? "active" : ""}
              onClick={() => changeTourView("rows")}
              title="Table row view"
              aria-label="Table row view"
            >
              <span className="material-symbols-outlined">table_rows</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function AdminPagination({ page, totalPages, totalItems, pageSize, onChange }) {
  if (totalItems === 0) return null;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, totalItems);
  return (
    <div className="admin-pagination">
      <span>
        Showing {first}–{last} of {totalItems}
      </span>
      <div>
        <button onClick={() => onChange(page - 1)} disabled={page === 1}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

function DurationVariantPricingPanel({
  variant,
  option,
  durationIndex,
  slotsKey,
  tiersKey,
  groupSizeOptions,
  updateDurationOption,
  updateDurationPricingTier,
  addDurationPricingTier,
  removeDurationPricingTier,
}) {
  const tiers = option[tiersKey] || [];
  const label = variant === "Half Day" ? "Half Day" : "Full Day";
  return (
    <section className="admin-pricing-mode">
      <h3>{label} pricing</h3>
      <label>Available slots<input required type="number" min="1" max="500" value={option[slotsKey]} onChange={(event) => updateDurationOption(durationIndex, slotsKey, event.target.value)} /></label>
      <div className="admin-pricing-tier-list">
        {tiers.map((tier, tierIndex) => (
          <div className="admin-pricing-tier-row" key={tierIndex}>
            <label>Travellers<select value={tier.travellers} onChange={(event) => updateDurationPricingTier(durationIndex, tiersKey, tierIndex, "travellers", event.target.value)}>{groupSizeOptions.map((count) => <option value={count} key={count}>{count} {count === 1 ? "person" : "people"}</option>)}</select></label>
            <label>INR per person<input required type="number" min="1" step="1" value={tier.price_per_person} onChange={(event) => updateDurationPricingTier(durationIndex, tiersKey, tierIndex, "price_per_person", event.target.value)} placeholder={variant === "Half Day" ? "1800" : "3000"} /></label>
            <button type="button" className="repeat-remove" disabled={tiers.length === 1} onClick={() => removeDurationPricingTier(durationIndex, tiersKey, tierIndex)} aria-label={`Remove ${label} price for ${tier.travellers} travellers`}><span className="material-symbols-outlined">delete</span></button>
          </div>
        ))}
      </div>
      <button type="button" className="repeat-add" onClick={() => addDurationPricingTier(durationIndex, tiersKey)}><span className="material-symbols-outlined">add</span>Add {label.toLowerCase()} price</button>
    </section>
  );
}

function TourEditorV2({ tour, session, onCancel, onSaved }) {
  const [form, setForm] = useState(() => ({
    title: tour?.title || "",
    description: tour?.description || "",
    image_url: tour?.image_url || "",
    city: tour?.city || "Mumbai",
    mode: tour?.mode === "Private"
      ? "Private"
      : ["Both", "Shared & Private"].includes(tour?.mode)
        ? "Both"
        : "Shared",
    trip_type: getEditorTripType(tour?.trip_type),
    category: tour?.category || "",
    duration_options: getTourEditorDurationOptions(tour),
    capacity: tour?.capacity || 20,
    capacity_modes: tour?.pricing?.capacity_modes || tour?.capacity_modes || ["Shared", "Private"],
    capacity_options: tour?.pricing?.capacity_options?.length ? tour.pricing.capacity_options : [{ value: tour?.capacity || 20, modes: tour?.pricing?.capacity_modes || tour?.capacity_modes || ["Shared", "Private"] }],
    schedule_type: tour?.schedule_type || "Specific date",
    departure_date: tour?.departure_date || "",
    time_slots: tour?.time_slots?.length
      ? tour.time_slots
      : tour?.start_time
        ? [tour.start_time]
        : [""],
    time_slot_modes: (tour?.time_slots?.length ? tour.time_slots : tour?.start_time ? [tour.start_time] : [""]).map((_, index) => tour?.pricing?.time_slot_modes?.[index] || tour?.time_slot_modes?.[index] || ["Shared", "Private"]),
    availability_options: tour?.pricing?.availability_options?.length
      ? tour.pricing.availability_options
      : (tour?.availability_options?.length ? tour.availability_options : [{ schedule_type: tour?.schedule_type || "Specific date", departure_date: tour?.departure_date || "", modes: ["Shared", "Private"] }]),
    guide_name: tour?.guide_name || "",
    highlights: (tour?.highlights?.length
      ? tour.highlights
      : [{ title: "", description: "" }]
    ).map((highlight) => ({
      title: getTourHighlightTitle(highlight),
      description:
        typeof highlight === "string" ? "" : highlight?.description || "",
    })),
    inclusions: (tour?.inclusions || []).join(", "),
    inclusion_items: tour?.pricing?.inclusion_options?.length
      ? tour.pricing.inclusion_options
      : (tour?.inclusions?.length ? tour.inclusions.map((text) => ({ text, modes: ["Shared", "Private"] })) : [{ text: "", modes: ["Shared", "Private"] }]),
    inclusion_modes: tour?.pricing?.inclusion_modes || tour?.inclusion_modes || ["Shared", "Private"],
    gallery_images: (tour?.gallery_images || []).join("\n"),
    meeting_details: tour?.meeting_details || "",
    meeting_detail_options: tour?.pricing?.meeting_detail_options?.length
      ? tour.pricing.meeting_detail_options
      : (tour?.meeting_detail_options?.length ? tour.meeting_detail_options : [{ text: tour?.meeting_details || "", modes: ["Shared", "Private"] }]),
    start_meeting_point: tour?.start_meeting_point || "",
    start_meeting_map_url: tour?.start_meeting_map_url || "",
    end_meeting_point: tour?.end_meeting_point || "",
    end_meeting_map_url: tour?.end_meeting_map_url || "",
    meeting_locations: (
      Array.isArray(tour?.meeting_locations) && tour.meeting_locations.length
        ? tour.meeting_locations
        : [{
            start_meeting_point: tour?.start_meeting_point || "",
            start_meeting_map_url: tour?.start_meeting_map_url || "",
            end_meeting_point: tour?.end_meeting_point || "",
            end_meeting_map_url: tour?.end_meeting_map_url || "",
          }]
    ).map((location) => ({
      start_meeting_point: location?.start_meeting_point || "",
      start_meeting_map_url: location?.start_meeting_map_url || "",
      end_meeting_point: location?.end_meeting_point || "",
      end_meeting_map_url: location?.end_meeting_map_url || "",
      modes: location?.modes || ["Shared", "Private"],
    })),
    traveller_video_url: tour?.traveller_video_url || "",
    faq_items: (tour?.faq_items?.length
      ? tour.faq_items
      : [{ question: "", answer: "" }]
    ).map((item) => ({
      question: item?.question || "",
      answer: item?.answer || "",
    })),
    review_items: (tour?.review_items?.length
      ? tour.review_items
      : [{
          name: "",
          rating: 5,
          review_heading: "",
          review_point: "",
          guide_rating: 5,
          meeting_or_pickup_rating: 5,
          value_for_money_rating: 5,
          date: "",
          source: "",
          link: "",
        }]
    ).map((item) => ({
      id: item?.id,
      name: item?.name || item?.author || "",
      rating: item?.rating || 5,
      review_heading: item?.review_heading || "",
      review_point: item?.review_point || item?.review || item?.text || "",
      guide_rating: item?.guide_rating || 5,
      meeting_or_pickup_rating: item?.meeting_or_pickup_rating || 5,
      value_for_money_rating: item?.value_for_money_rating || 5,
      date: item?.date || "",
      source: ["tripadvisor", "google"].includes((item?.source || "").trim().toLowerCase())
        ? (item.source.trim().toLowerCase() === "tripadvisor" ? "Tripadvisor" : "Google")
        : item?.source ? "Other" : "",
      source_custom: ["tripadvisor", "google"].includes((item?.source || "").trim().toLowerCase())
        ? ""
        : item?.source || "",
      link: item?.link || "",
    })),
    tag: tour?.tag || "",
    featured: tour?.featured || false,
    dark: tour?.dark || false,
    published: tour?.published ?? true,
  }));
  const [imageFile, setImageFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const meetingLocationRefs = useRef([]);
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const updateTourMode = (mode) => setForm((current) => ({
    ...current,
    mode,
    duration_options: current.duration_options.map((option) => ({
      ...option,
      pricing_modes: mode === "Both" ? ["Shared", "Private"] : [mode],
    })),
  }));
  const removeGalleryImage = (index) => {
    const images = form.gallery_images.split("\n").map((image) => image.trim()).filter(Boolean);
    update("gallery_images", images.filter((_, imageIndex) => imageIndex !== index).join("\n"));
  };
  const removeGalleryFile = (index) => {
    setGalleryFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
  };
  const updateTimeSlot = (index, value) => {
    setForm((current) => ({
      ...current,
      time_slots: current.time_slots.map((slot, slotIndex) =>
        slotIndex === index ? value : slot,
      ),
    }));
  };
  const addTimeSlot = () => {
    setForm((current) => ({
      ...current,
      time_slots: [...current.time_slots, ""],
      time_slot_modes: [...current.time_slot_modes, [...(current.time_slot_modes[0] || ["Shared", "Private"])]],
    }));
  };
  const removeTimeSlot = (index) => {
    setForm((current) => ({
      ...current,
      time_slots: current.time_slots.filter((_, slotIndex) => slotIndex !== index),
      time_slot_modes: current.time_slot_modes.filter((_, slotIndex) => slotIndex !== index),
    }));
  };
  const toggleTimeSlotMode = (index, mode) => setForm((current) => ({ ...current, time_slot_modes: current.time_slot_modes.map((modes, i) => i === index ? ((modes || []).includes(mode) ? (modes || []).filter((item) => item !== mode) : [...(modes || []), mode]) : modes) }));
  const addAvailabilityOption = () => setForm((current) => ({ ...current, availability_options: [...current.availability_options, { schedule_type: "Daily", departure_date: "", modes: ["Shared"] }] }));
  const updateAvailabilityOption = (index, field, value) => setForm((current) => ({ ...current, availability_options: current.availability_options.map((item, i) => i === index ? { ...item, [field]: value } : item) }));
  const toggleAvailabilityMode = (index, mode) => setForm((current) => ({ ...current, availability_options: current.availability_options.map((item, i) => i === index ? { ...item, modes: item.modes.includes(mode) ? item.modes.filter((entry) => entry !== mode) : [...item.modes, mode] } : item) }));
  const updateMeetingDetailOption = (index, field, value) => setForm((current) => ({ ...current, meeting_detail_options: current.meeting_detail_options.map((item, i) => i === index ? { ...item, [field]: value } : item) }));
  const addMeetingDetailOption = () => setForm((current) => ({ ...current, meeting_detail_options: [...current.meeting_detail_options, { text: "", modes: ["Shared"] }] }));
  const removeMeetingDetailOption = (index) => setForm((current) => ({ ...current, meeting_detail_options: current.meeting_detail_options.filter((_, i) => i !== index) }));
  const toggleMeetingDetailMode = (index, mode) => setForm((current) => ({ ...current, meeting_detail_options: current.meeting_detail_options.map((item, i) => i === index ? { ...item, modes: item.modes.includes(mode) ? item.modes.filter((entry) => entry !== mode) : [...item.modes, mode] } : item) }));
  const updateInclusionItem = (index, value) => setForm((current) => ({ ...current, inclusion_items: current.inclusion_items.map((item, i) => i === index ? { ...item, text: value } : item) }));
  const toggleInclusionMode = (index, mode) => setForm((current) => ({ ...current, inclusion_items: current.inclusion_items.map((item, i) => i === index ? { ...item, modes: (item.modes || []).includes(mode) ? (item.modes || []).filter((entry) => entry !== mode) : [...(item.modes || []), mode] } : item) }));
  const addInclusionItem = () => setForm((current) => ({ ...current, inclusion_items: [...current.inclusion_items, { text: "", modes: ["Shared", "Private"] }] }));
  const removeInclusionItem = (index) => setForm((current) => ({ ...current, inclusion_items: current.inclusion_items.length <= 1 ? current.inclusion_items : current.inclusion_items.filter((_, i) => i !== index) }));
  const updateCapacityOption = (index, field, value) => setForm((current) => ({ ...current, capacity_options: current.capacity_options.map((item, i) => i === index ? { ...item, [field]: value } : item) }));
  const toggleCapacityMode = (index, mode) => setForm((current) => ({ ...current, capacity_options: current.capacity_options.map((item, i) => i === index ? { ...item, modes: (item.modes || []).includes(mode) ? (item.modes || []).filter((entry) => entry !== mode) : [...(item.modes || []), mode] } : item) }));
  const addCapacityOption = () => setForm((current) => ({ ...current, capacity_options: [...current.capacity_options, { value: "", modes: ["Shared"] }] }));
  const removeCapacityOption = (index) => setForm((current) => ({ ...current, capacity_options: current.capacity_options.length <= 1 ? current.capacity_options : current.capacity_options.filter((_, i) => i !== index) }));
  const updateMeetingLocation = (index, field, value) => {
    setForm((current) => ({
      ...current,
      meeting_locations: current.meeting_locations.map((location, locationIndex) =>
        locationIndex === index ? { ...location, [field]: value } : location,
      ),
    }));
  };
  const addMeetingLocation = () => {
    setForm((current) => {
      const locations = Array.isArray(current.meeting_locations)
        ? current.meeting_locations
        : [];
      if (locations.length >= 10) return current;
      const nextIndex = locations.length;
      setTimeout(() => {
        meetingLocationRefs.current[nextIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
        meetingLocationRefs.current[nextIndex]?.querySelector("input")?.focus();
      }, 0);
      return {
        ...current,
        meeting_locations: [...locations, {
          modes: ["Shared", "Private"],
          start_meeting_point: "",
          start_meeting_map_url: "",
          end_meeting_point: "",
          end_meeting_map_url: "",
        }],
      };
    });
  };
  const removeMeetingLocation = (index) => {
    setForm((current) => ({
      ...current,
      meeting_locations: current.meeting_locations.filter(
        (_, locationIndex) => locationIndex !== index,
      ),
    }));
  };
  const updateDurationOption = (durationIndex, field, value) => {
    setForm((current) => ({
      ...current,
      duration_options: current.duration_options.map((option, optionIndex) =>
        optionIndex === durationIndex ? { ...option, [field]: value } : option,
      ),
    }));
  };
  const updateDurationPricingTier = (
    durationIndex,
    field,
    tierIndex,
    tierField,
    value,
  ) => {
    setForm((current) => ({
      ...current,
      duration_options: current.duration_options.map((option, optionIndex) =>
        optionIndex === durationIndex
          ? {
              ...option,
              [field]: option[field].map((tier, currentTierIndex) =>
                currentTierIndex === tierIndex
                  ? { ...tier, [tierField]: value }
                  : tier,
              ),
            }
          : option,
      ),
    }));
  };
  const addDurationPricingTier = (durationIndex, field) => {
    setForm((current) => ({
      ...current,
      duration_options: current.duration_options.map((option, optionIndex) => {
        if (optionIndex !== durationIndex) return option;
        const usedTravellerCounts = new Set(
          option[field].map((tier) => Number(tier.travellers)),
        );
        let nextTravellerCount = 1;
        while (usedTravellerCounts.has(nextTravellerCount)) nextTravellerCount += 1;
        return {
          ...option,
          [field]: [
            ...option[field],
            { travellers: nextTravellerCount, price_per_person: "" },
          ],
        };
      }),
    }));
  };
  const removeDurationPricingTier = (durationIndex, field, tierIndex) => {
    setForm((current) => ({
      ...current,
      duration_options: current.duration_options.map((option, optionIndex) =>
        optionIndex === durationIndex
          ? {
              ...option,
              [field]: option[field].filter(
                (_, currentTierIndex) => currentTierIndex !== tierIndex,
              ),
            }
          : option,
      ),
    }));
  };
  const updateDurationPricingModes = (durationIndex, pricingModes) => {
    setForm((current) => ({
      ...current,
      duration_options: current.duration_options.map((option, optionIndex) => optionIndex === durationIndex
        ? {
            ...option,
            pricing_modes: pricingModes,
            pricing_variants: [
              ...pricingModes,
              ...(option.pricing_variants || []).filter((variant) => ["Half Day", "Full Day"].includes(variant)),
            ],
          }
        : option),
    }));
  };
  const selectDurationVariant = (durationIndex, variant) => setForm((current) => ({
    ...current,
    duration_options: current.duration_options.map((option, optionIndex) => {
      if (optionIndex !== durationIndex) return option;
      const variants = option.pricing_variants || option.pricing_modes || ["Shared"];
      const nextVariants = variants.includes(variant)
        ? variants.filter((item) => item !== variant)
        : [...variants, variant];
      return {
        ...option,
        pricing_modes: nextVariants.filter((item) => ["Shared", "Private"].includes(item)),
        pricing_variants: nextVariants,
        duration_type: nextVariants.includes("Full Day") ? "Full Day" : "Half Day",
      };
    }),
  }));
  const toggleDurationBookingSelection = (durationIndex, selection) => setForm((current) => ({
    ...current,
    duration_options: current.duration_options.map((option, optionIndex) => {
      if (optionIndex !== durationIndex) return option;
      const variants = option.pricing_variants || option.pricing_modes || ["Shared"];
      const bookingModes = selection === "Both" ? ["Shared", "Private"] : [selection];
      const hasSelection = bookingModes.every((mode) => variants.includes(mode));
      const nextVariants = hasSelection
        ? variants.filter((variant) => !bookingModes.includes(variant))
        : [...variants.filter((variant) => !bookingModes.includes(variant)), ...bookingModes];
      return {
        ...option,
        pricing_modes: nextVariants.filter((variant) => ["Shared", "Private"].includes(variant)),
        pricing_variants: nextVariants,
      };
    }),
  }));
  const addDurationOption = () => {
    setForm((current) => (
      current.duration_options.length >= 12
        ? current
        : {
            ...current,
            duration_options: [...current.duration_options, {
              id: createDurationOptionId(),
              duration: "",
              duration_type: "Half Day",
              duration_value: "",
              duration_unit: "hours",
              duration_minutes: 0,
              shared_slots: Number(current.capacity) || 20,
              private_slots: Number(current.capacity) || 20,
              half_day_slots: Number(current.capacity) || 20,
              full_day_slots: Number(current.capacity) || 20,
              pricing_modes: ["Shared"],
              pricing_variants: ["Shared"],
              shared_pricing_tiers: [{ travellers: 1, price_per_person: "" }],
              private_pricing_tiers: [{ travellers: 1, price_per_person: "" }],
              half_day_pricing_tiers: [{ travellers: 1, price_per_person: "" }],
              full_day_pricing_tiers: [{ travellers: 1, price_per_person: "" }],
            }],
          }
    ));
  };
  const removeDurationOption = (durationIndex) => {
    setForm((current) => (
      current.duration_options.length <= 1
        ? current
        : {
            ...current,
            duration_options: current.duration_options.filter(
              (_, optionIndex) => optionIndex !== durationIndex,
            ),
          }
    ));
  };
  const updateHighlight = (index, field, value) => {
    setForm((current) => ({
      ...current,
      highlights: current.highlights.map((highlight, highlightIndex) =>
        highlightIndex === index ? { ...highlight, [field]: value } : highlight,
      ),
    }));
  };
  const addHighlight = () => {
    setForm((current) => ({
      ...current,
      highlights: [...current.highlights, { title: "", description: "" }],
    }));
  };
  const removeHighlight = (index) => {
    setForm((current) => ({
      ...current,
      highlights: current.highlights.filter(
        (_, highlightIndex) => highlightIndex !== index,
      ),
    }));
  };
  const moveHighlight = (index, direction) => {
    setForm((current) => {
      const destination = index + direction;
      if (destination < 0 || destination >= current.highlights.length) {
        return current;
      }
      const highlights = [...current.highlights];
      [highlights[index], highlights[destination]] = [
        highlights[destination],
        highlights[index],
      ];
      return { ...current, highlights };
    });
  };
  const updateFaq = (index, field, value) => {
    setForm((current) => ({
      ...current,
      faq_items: current.faq_items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  };
  const updateReview = (index, field, value) => {
    setForm((current) => ({
      ...current,
      review_items: current.review_items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  };
  const updateReviewSource = (index, value) => {
    setForm((current) => ({
      ...current,
      review_items: current.review_items.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, source: value, source_custom: value === "Other" ? item.source_custom : "" }
          : item,
      ),
    }));
  };
  const addFaq = () => {
    setForm((current) => ({
      ...current,
      faq_items: [...current.faq_items, { question: "", answer: "" }],
    }));
  };
  const addReview = () => {
    setForm((current) => ({
      ...current,
      review_items: [...current.review_items, {
        name: "",
        rating: 5,
        review_heading: "",
        review_point: "",
        guide_rating: 5,
        meeting_or_pickup_rating: 5,
        value_for_money_rating: 5,
        date: "",
        source: "",
        source_custom: "",
        link: "",
      }],
    }));
  };
  const removeFaq = (index) => {
    setForm((current) => ({
      ...current,
      faq_items: current.faq_items.filter((_, itemIndex) => itemIndex !== index),
    }));
  };
  const removeReview = (index) => {
    setForm((current) => ({
      ...current,
      review_items: current.review_items.filter((_, itemIndex) => itemIndex !== index),
    }));
  };
  const submit = async (event) => {
    event.preventDefault();
    setStatus("");
    const normalizePricingTiers = (tiers) =>
      tiers.map((tier) => ({
        travellers: Number(tier.travellers),
        price_per_person: Number(tier.price_per_person),
      }));
    const invalidPricingTier = (tiers) =>
      tiers.find(
        (tier) =>
          !Number.isInteger(tier.travellers) ||
          tier.travellers < 1 ||
          !Number.isFinite(tier.price_per_person) ||
          tier.price_per_person <= 0,
      );
    const hasDuplicateTravellerCount = (tiers) =>
      new Set(tiers.map((tier) => tier.travellers)).size !== tiers.length;
    const durationOptions = form.duration_options.map((option) => {
      const durationValue = Number(option.duration_value);
      const durationMinutes = option.duration_unit === "hours" ? Number(option.duration_minutes || 0) : 0;
      const durationUnit = option.duration_unit;
      const durationLabel = `${durationValue} ${durationValue === 1 ? durationUnit.slice(0, -1) : durationUnit}${durationMinutes ? ` ${durationMinutes} ${durationMinutes === 1 ? "minute" : "minutes"}` : ""}`;
      return {
      id: String(option.id || createDurationOptionId()).trim(),
      duration: durationLabel,
      duration_type: option.duration_type,
      duration_value: durationValue,
      duration_unit: durationUnit,
      duration_minutes: durationMinutes,
      shared_slots: option.pricing_modes.includes("Shared") ? Number(option.shared_slots) : null,
      private_slots: option.pricing_modes.includes("Private") ? Number(option.private_slots) : null,
      half_day_slots: option.pricing_variants.includes("Half Day") ? Number(option.half_day_slots) : null,
      full_day_slots: option.pricing_variants.includes("Full Day") ? Number(option.full_day_slots) : null,
      available_modes: ["Shared", "Private"].filter((mode) =>
        option.pricing_modes.includes(mode),
      ),
      available_variants: option.pricing_variants,
      shared_tiers: option.pricing_modes.includes("Shared")
        ? normalizePricingTiers(option.shared_pricing_tiers)
        : [],
      private_tiers: option.pricing_modes.includes("Private")
        ? normalizePricingTiers(option.private_pricing_tiers)
        : [],
      half_day_tiers: option.pricing_variants.includes("Half Day")
        ? normalizePricingTiers(option.half_day_pricing_tiers)
        : [],
      full_day_tiers: option.pricing_variants.includes("Full Day")
        ? normalizePricingTiers(option.full_day_pricing_tiers)
        : [],
      };
    });
    if (!durationOptions.length) {
      setStatus("Add at least one duration before saving this tour.");
      return;
    }
    const seenDurations = new Set();
    for (let index = 0; index < durationOptions.length; index += 1) {
      const option = durationOptions[index];
      const optionNumber = index + 1;
      const normalizedDuration = option.duration.toLowerCase();
      if (option.duration.length < 2) {
        setStatus(`Duration ${optionNumber} needs a clear duration, such as 4 hours 30 minutes.`);
        return;
      }
      if (!Number.isInteger(option.duration_minutes) || option.duration_minutes < 0 || option.duration_minutes > 59) {
        setStatus(`${option.duration}: minutes must be between 0 and 59.`);
        return;
      }
      if (seenDurations.has(normalizedDuration)) {
        setStatus(`Duration ${optionNumber} duplicates another duration. Give each option a unique label.`);
        return;
      }
      seenDurations.add(normalizedDuration);
      if (!option.available_variants.length) {
        setStatus(`Duration ${optionNumber}: choose at least one of Shared, Private, Half Day, or Full Day.`);
        return;
      }
      for (const [tourStyle, tiers] of [
        ["Shared", option.shared_tiers],
        ["Private", option.private_tiers],
        ["Half Day", option.half_day_tiers],
        ["Full Day", option.full_day_tiers],
      ]) {
        if (!option.available_variants.includes(tourStyle)) continue;
        if (!tiers.length) {
          setStatus(`${option.duration}: add at least one ${tourStyle.toLowerCase()} tour price.`);
          return;
        }
        const invalidTier = invalidPricingTier(tiers);
        if (invalidTier) {
          setStatus(
            `${option.duration}: ${tourStyle.toLowerCase()} tour price for ${invalidTier.travellers || "this"} ${invalidTier.travellers === 1 ? "person" : "people"} is required and must be greater than zero.`,
          );
          return;
        }
        if (hasDuplicateTravellerCount(tiers)) {
          setStatus(`${option.duration}: each group size can be added only once for ${tourStyle.toLowerCase()} prices.`);
          return;
        }
      }
    }
    const incompleteInclusionModeIndex = form.inclusion_items.findIndex(
      (item) => item.text.trim() && !(item.modes || []).length,
    );
    if (incompleteInclusionModeIndex >= 0) {
      setStatus(`Inclusion ${incompleteInclusionModeIndex + 1}: select Shared, Private, or both.`);
      return;
    }
    const incompleteCapacityModeIndex = form.capacity_options.findIndex(
      (item) => Number(item.value) >= 1 && !(item.modes || []).length,
    );
    if (incompleteCapacityModeIndex >= 0) {
      setStatus(`Group capacity ${incompleteCapacityModeIndex + 1}: select at least one variant.`);
      return;
    }
    const highlights = form.highlights.map((highlight) => ({
      title: highlight.title.trim(),
      description: highlight.description.trim(),
    }));
    const incompleteHighlightIndex = highlights.findIndex(
      (highlight) => Boolean(highlight.title) !== Boolean(highlight.description),
    );
    if (incompleteHighlightIndex >= 0) {
      setStatus(
        `Highlight ${incompleteHighlightIndex + 1}: complete both the title and description.`,
      );
      return;
    }
    const faqItems = form.faq_items.map((item) => ({
      question: item.question.trim(),
      answer: item.answer.trim(),
    }));
    const reviewItems = form.review_items.map((item) => ({
      id: item.id,
      name: item.name.trim(),
      rating: Number(item.rating) || 5,
      review_heading: item.review_heading.trim(),
      review_point: item.review_point.trim(),
      guide_rating: Number(item.guide_rating) || 5,
      meeting_or_pickup_rating: Number(item.meeting_or_pickup_rating) || 5,
      value_for_money_rating: Number(item.value_for_money_rating) || 5,
      date: item.date.trim() || null,
      source: (item.source === "Other" ? item.source_custom : item.source).trim(),
      link: item.link.trim() || null,
    }));
    const invalidReviewRatingIndex = reviewItems.findIndex((item) =>
      [
        item.rating,
        item.guide_rating,
        item.meeting_or_pickup_rating,
        item.value_for_money_rating,
      ].some((rating) => !Number.isInteger(rating) || rating < 1 || rating > 5),
    );
    if (invalidReviewRatingIndex >= 0) {
      setStatus(`Review ${invalidReviewRatingIndex + 1}: ratings must be whole numbers from 1 to 5.`);
      return;
    }
    const incompleteFaqIndex = faqItems.findIndex(
      (item) => Boolean(item.question) !== Boolean(item.answer),
    );
    if (incompleteFaqIndex >= 0) {
      setStatus(`FAQ ${incompleteFaqIndex + 1}: complete both the question and answer.`);
      return;
    }
    const incompleteReviewIndex = reviewItems.findIndex(
      (item) => Boolean(item.name) !== Boolean(item.review_point),
    );
    if (incompleteReviewIndex >= 0) {
      setStatus(`Review ${incompleteReviewIndex + 1}: complete both the traveller name and review.`);
      return;
    }
    const meetingLocations = form.meeting_locations
      .map((location) => ({
        modes: location.modes || ["Shared", "Private"],
        start_meeting_point: location.start_meeting_point.trim(),
        start_meeting_map_url: location.start_meeting_map_url.trim() || null,
        end_meeting_point: location.end_meeting_point.trim(),
        end_meeting_map_url: location.end_meeting_map_url.trim() || null,
      }))
      .filter((location) => Object.values(location).some(Boolean));
    const primaryMeetingLocation = meetingLocations[0] || {
      start_meeting_point: "",
      start_meeting_map_url: null,
      end_meeting_point: "",
      end_meeting_map_url: null,
    };
    const capacityModes = [...new Set(form.capacity_options.flatMap((item) => item.modes || []))];
    const inclusionModes = [...new Set(form.inclusion_items.flatMap((item) => item.modes || []))];
    setSaving(true);
    const timeSlots = [...new Set(
      form.time_slots.map((slot) => slot.trim()).filter(Boolean),
    )];
    const timeSlotModes = timeSlots.map((slot) => {
      const sourceIndex = form.time_slots.findIndex((item) => item.trim() === slot);
      return form.time_slot_modes[sourceIndex] || [];
    });
    const primaryDurationOption = durationOptions[0];
    const allSharedPricingTiers = durationOptions.flatMap(
      (option) => option.shared_tiers,
    );
    const allPrivatePricingTiers = durationOptions.flatMap(
      (option) => option.private_tiers,
    );
    const allHalfDayPricingTiers = durationOptions.flatMap(
      (option) => option.half_day_tiers,
    );
    const allFullDayPricingTiers = durationOptions.flatMap(
      (option) => option.full_day_tiers,
    );
    const allPricingTiers = [...allSharedPricingTiers, ...allPrivatePricingTiers, ...allHalfDayPricingTiers, ...allFullDayPricingTiers];
    const availablePricingModes = ["Shared", "Private"].filter((mode) =>
      durationOptions.some((option) => option.available_modes.includes(mode)),
    );
    const defaultPublicPrice = Math.min(
      ...allPricingTiers.map((tier) => tier.price_per_person),
    );
    const durationLabels = [...new Set(durationOptions.map((option) => option.duration))];
    const durationSummary = (
      durationLabels.length === 1
        ? durationLabels[0]
        : `${durationLabels[0]} + ${durationLabels.length - 1} more duration${durationLabels.length === 2 ? "" : "s"}`
    ).slice(0, 80);
    const {
      duration_options: _durationOptions,
      meeting_locations: _meetingLocations,
      ...formValues
    } = form;
    const payload = {
      ...formValues,
      duration: durationSummary,
      mode: form.mode,
      price: defaultPublicPrice,
      capacity: Number(form.capacity_options[0]?.value || form.capacity),
      capacity_modes: capacityModes,
      capacity_options: form.capacity_options.map((item) => ({ value: Number(item.value), modes: item.modes || [] })).filter((item) => Number.isInteger(item.value) && item.value >= 1),
      departure_date:
        form.schedule_type === "Daily" ? null : form.departure_date || null,
      start_time: timeSlots[0] || null,
      time_slots: timeSlots,
      time_slot_modes: timeSlotModes,
      availability_options: form.availability_options,
      guide_name: form.guide_name.trim() || null,
      highlights: highlights.filter(
        (highlight) => highlight.title && highlight.description,
      ),
      inclusions: form.inclusion_items.map((item) => item.text.trim()).filter(Boolean),
      inclusion_modes: inclusionModes,
      inclusion_options: form.inclusion_items.filter((item) => item.text.trim()).map((item) => ({ text: item.text.trim(), modes: item.modes || [] })),
      gallery_images: form.gallery_images
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      meeting_details: form.meeting_details.trim(),
      meeting_detail_options: form.meeting_detail_options.filter((item) => item.text.trim()).map((item) => ({ text: item.text.trim(), modes: item.modes })),
      start_meeting_point: primaryMeetingLocation.start_meeting_point,
      start_meeting_map_url: primaryMeetingLocation.start_meeting_map_url,
      end_meeting_point: primaryMeetingLocation.end_meeting_point,
      end_meeting_map_url: primaryMeetingLocation.end_meeting_map_url,
      meeting_locations: meetingLocations,
      traveller_video_url: form.traveller_video_url.trim() || null,
      private_price: allPrivatePricingTiers.length
        ? Math.min(...allPrivatePricingTiers.map((tier) => tier.price_per_person))
        : null,
      pricing: {
        currency: "INR",
        pricing_model: "per_person_by_group_size",
        tiers: primaryDurationOption.shared_tiers.length
          ? primaryDurationOption.shared_tiers
          : primaryDurationOption.private_tiers.length
            ? primaryDurationOption.private_tiers
            : primaryDurationOption.half_day_tiers.length
              ? primaryDurationOption.half_day_tiers
              : primaryDurationOption.full_day_tiers,
        shared_tiers: primaryDurationOption.shared_tiers,
        private_tiers: primaryDurationOption.private_tiers,
        available_modes: availablePricingModes.length ? availablePricingModes : null,
        time_slot_modes: timeSlotModes,
        availability_options: form.availability_options,
        inclusion_modes: inclusionModes,
        inclusion_options: form.inclusion_items.filter((item) => item.text.trim()).map((item) => ({ text: item.text.trim(), modes: item.modes || [] })),
        capacity_modes: capacityModes,
        capacity_options: form.capacity_options.map((item) => ({ value: Number(item.value), modes: item.modes })).filter((item) => Number.isInteger(item.value) && item.value >= 1),
        meeting_detail_options: form.meeting_detail_options,
        duration_options: durationOptions,
      },
      faq_items: faqItems.filter((item) => item.question && item.answer),
      review_items: reviewItems.filter((item) => item.name && item.review_point),
    };
    try {
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);
        const uploadResponse = await fetch(
          `${apiBaseUrl}/api/admin/tour-images`,
          {
            method: "POST",
            headers: { Authorization: `Bearer ${session.token}` },
            body: uploadData,
          },
        );
        const uploadBody = await uploadResponse.json();
        if (!uploadResponse.ok)
          throw new Error(
            formatApiError(uploadBody.detail, "Unable to upload the tour image."),
          );
        payload.image_url = uploadBody.image_url;
      } else if (!tour) {
        throw new Error("Please choose a tour image.");
      }
      if (galleryFiles.length) {
        const uploadedImages = await Promise.all(galleryFiles.map(async (file) => {
          const data = new FormData();
          data.append("image", file);
          const response = await fetch(`${apiBaseUrl}/api/admin/tour-images`, { method: "POST", headers: { Authorization: `Bearer ${session.token}` }, body: data });
          const body = await response.json();
          if (!response.ok) throw new Error(formatApiError(body.detail, "Unable to upload a gallery image."));
          return body.image_url;
        }));
        payload.gallery_images = [...payload.gallery_images, ...uploadedImages];
      }
      if (videoFile) {
        const data = new FormData();
        data.append("video", videoFile);
        const response = await fetch(`${apiBaseUrl}/api/admin/tour-videos`, { method: "POST", headers: { Authorization: `Bearer ${session.token}` }, body: data });
        const body = await response.json();
        if (!response.ok) throw new Error(formatApiError(body.detail, "Unable to upload the traveller video."));
        payload.traveller_video_url = body.video_url;
      }
      const response = await fetch(
        `${apiBaseUrl}/api/admin/tours${tour ? `/${tour.id}` : ""}`,
        {
          method: tour ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.token}`,
          },
          body: JSON.stringify(payload),
        },
      );
      const body = await response.json();
      if (!response.ok)
        throw new Error(formatApiError(body.detail, "Unable to save the tour."));
      onSaved(body);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const groupSizeOptions = Array.from(
    {
      length: Math.min(Math.max(Number(form.capacity) || 6, 6), 50),
    },
    (_, index) => index + 1,
  );
  return (
    <main className="top-space">
      <section className="section admin-editor">
        <div className="admin-heading">
          <div>
            <Eyebrow>Private management</Eyebrow>
            <h1>{tour ? "Edit tour" : "Add a tour"}</h1>
            <p className="lead">
              Add every detail travellers need to make a confident booking.
            </p>
          </div>
          <button className="text-button" onClick={onCancel}>
            Back to dashboard
          </button>
        </div>
        <form className="contact-form admin-form" onSubmit={submit}>
          <label>
            Tour title
            <input
              required
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
            />
          </label>
          <label>
            City
            <select
              value={form.city}
              onChange={(event) => update("city", event.target.value)}
            >
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Hyderabad</option>
            </select>
          </label>
          <fieldset className="admin-tour-options">
            <legend>Tour options</legend>
            <label>
              Tour style
              <select
                value={form.mode}
                onChange={(event) => updateTourMode(event.target.value)}
              >
                <option value="Shared">Shared</option>
                <option value="Private">Private</option>
                <option value="Both">Shared or Private</option>
              </select>
            </label>
            <label>
              Duration
              <select
                value={form.trip_type}
                onChange={(event) => update("trip_type", event.target.value)}
              >
                {TRIP_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <small>Choose Shared or Private, then choose Half Day or Full Day.</small>
          </fieldset>
          <label>
            Description
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
            />
          </label>
          <label>
            Tour image
            <input
              required={!tour}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) =>
                setImageFile(event.target.files?.[0] || null)
              }
            />
            <small>
              {imageFile
                ? imageFile.name
                : tour
                  ? "Leave empty to keep the current image."
                  : "JPEG, PNG, or WebP, up to 5 MB."}
            </small>
            {tour?.image_url && !imageFile && (
              <img className="admin-media-preview admin-main-image-preview" src={tour.image_url} alt="" />
            )}
          </label>
          <label>
            Category
            <select
              required
              value={form.category}
              onChange={(event) => update("category", event.target.value)}
            >
              <option value="" disabled>Select a category</option>
              <option value="Community">Community</option>
              <option value="Sightseeing">Sightseeing</option>
              <option value="Festival">Festive Experiences</option>
              <option value="Unique">Festive Experiences (legacy)</option>
              <option value="Heritage">Heritage</option>
              <option value="Food">Food</option>
              <option value="Culture">Culture</option>
              <option value="Walking">Walking</option>
              <option value="Adventure">Adventure</option>
              <option value="Cultural">Cultural (legacy)</option>
              <option value="City">City (legacy)</option>
            </select>
          </label>
          <fieldset className="admin-duration-options">
            <legend>Durations and prices</legend>
            <small>
              Add every duration this tour offers. Choose any combination of
              Shared, Private, Half Day, and Full Day, then enter only the
              relevant price forms.
            </small>
            <div className="admin-duration-option-list">
              {form.duration_options.map((durationOption, durationIndex) => (
                <section className="admin-duration-option" key={durationOption.id}>
                  <div className="admin-duration-option-heading">
                    <b>Duration {durationIndex + 1}</b>
                    {form.duration_options.length > 1 && (
                      <button
                        type="button"
                        className="repeat-remove"
                        onClick={() => removeDurationOption(durationIndex)}
                        aria-label={`Remove duration ${durationIndex + 1}`}
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="admin-duration-inputs"><label>Duration<input required type="number" min="1" max="365" value={durationOption.duration_value} onChange={(event) => updateDurationOption(durationIndex, "duration_value", event.target.value)} placeholder="4" /></label>{durationOption.duration_unit === "hours" && <label>Minutes<input type="number" min="0" max="59" value={durationOption.duration_minutes ?? 0} onChange={(event) => updateDurationOption(durationIndex, "duration_minutes", event.target.value)} placeholder="0" /></label>}<label>Unit<select value={durationOption.duration_unit} onChange={(event) => { const unit = event.target.value; updateDurationOption(durationIndex, "duration_unit", unit); if (unit !== "hours") updateDurationOption(durationIndex, "duration_minutes", 0); }}><option value="hours">Hours</option><option value="days">Days</option><option value="minutes">Minutes</option></select></label></div>
                  <div className="admin-pricing-type-options" role="group" aria-label={`Tour types for duration ${durationIndex + 1}`}>
                    <button
                      type="button"
                      className={durationOption.pricing_modes.length === 1 && durationOption.pricing_modes[0] === "Shared" ? "is-selected" : ""}
                      aria-pressed={durationOption.pricing_modes.length === 1 && durationOption.pricing_modes[0] === "Shared"}
                      onClick={() => toggleDurationBookingSelection(durationIndex, "Shared")}
                    >
                      <b>Shared only</b>
                      <small>Join fellow travellers</small>
                    </button>
                    <button
                      type="button"
                      className={durationOption.pricing_modes.length === 1 && durationOption.pricing_modes[0] === "Private" ? "is-selected" : ""}
                      aria-pressed={durationOption.pricing_modes.length === 1 && durationOption.pricing_modes[0] === "Private"}
                      onClick={() => toggleDurationBookingSelection(durationIndex, "Private")}
                    >
                      <b>Private only</b>
                      <small>Just their group</small>
                    </button>
                    <button
                      type="button"
                      className={durationOption.pricing_variants.includes("Half Day") ? "is-selected" : ""}
                      aria-pressed={durationOption.pricing_variants.includes("Half Day")}
                      onClick={() => selectDurationVariant(durationIndex, "Half Day")}
                    >
                      <b>Half Day</b>
                      <small>Show half-day pricing</small>
                    </button>
                    <button
                      type="button"
                      className={durationOption.pricing_variants.includes("Full Day") ? "is-selected" : ""}
                      aria-pressed={durationOption.pricing_variants.includes("Full Day")}
                      onClick={() => selectDurationVariant(durationIndex, "Full Day")}
                    >
                      <b>Full Day</b>
                      <small>Show full-day pricing</small>
                    </button>
                  </div>
                  <div className="admin-pricing-mode-grid">
                    {durationOption.pricing_variants.includes("Shared") && (
                    <section className="admin-pricing-mode">
                      <h3>Shared tour</h3>
                      <label>Available slots<input required type="number" min="1" max="500" value={durationOption.shared_slots} onChange={(event) => updateDurationOption(durationIndex, "shared_slots", event.target.value)} /></label>
                      <div className="admin-pricing-tier-list">
                        {durationOption.shared_pricing_tiers.map((tier, tierIndex) => (
                          <div className="admin-pricing-tier-row" key={tierIndex}>
                            <label>
                              Travellers
                              <select
                                value={tier.travellers}
                                onChange={(event) => updateDurationPricingTier(durationIndex, "shared_pricing_tiers", tierIndex, "travellers", event.target.value)}
                              >
                                {groupSizeOptions.map((count) => (
                                  <option value={count} key={count}>
                                    {count} {count === 1 ? "person" : "people"}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label>
                              INR per person
                              <input
                                required
                                type="number"
                                min="1"
                                step="1"
                                value={tier.price_per_person}
                                onChange={(event) => updateDurationPricingTier(durationIndex, "shared_pricing_tiers", tierIndex, "price_per_person", event.target.value)}
                                placeholder="2250"
                              />
                            </label>
                            <button
                              type="button"
                              className="repeat-remove"
                              disabled={durationOption.shared_pricing_tiers.length === 1}
                              onClick={() => removeDurationPricingTier(durationIndex, "shared_pricing_tiers", tierIndex)}
                              aria-label={`Remove shared price for ${tier.travellers} travellers`}
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        ))}
                      </div>
                      <button type="button" className="repeat-add" onClick={() => addDurationPricingTier(durationIndex, "shared_pricing_tiers")}>
                        <span className="material-symbols-outlined">add</span>
                        Add shared price
                      </button>
                    </section>
                    )}
                    {durationOption.pricing_variants.includes("Private") && (
                    <section className="admin-pricing-mode">
                      <h3>Private tour</h3>
                      <label>Available slots<input required type="number" min="1" max="500" value={durationOption.private_slots} onChange={(event) => updateDurationOption(durationIndex, "private_slots", event.target.value)} /></label>
                      <div className="admin-pricing-tier-list">
                        {durationOption.private_pricing_tiers.map((tier, tierIndex) => (
                          <div className="admin-pricing-tier-row" key={tierIndex}>
                            <label>
                              Travellers
                              <select
                                value={tier.travellers}
                                onChange={(event) => updateDurationPricingTier(durationIndex, "private_pricing_tiers", tierIndex, "travellers", event.target.value)}
                              >
                                {groupSizeOptions.map((count) => (
                                  <option value={count} key={count}>
                                    {count} {count === 1 ? "person" : "people"}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label>
                              INR per person
                              <input
                                required
                                type="number"
                                min="1"
                                step="1"
                                value={tier.price_per_person}
                                onChange={(event) => updateDurationPricingTier(durationIndex, "private_pricing_tiers", tierIndex, "price_per_person", event.target.value)}
                                placeholder="3800"
                              />
                            </label>
                            <button
                              type="button"
                              className="repeat-remove"
                              disabled={durationOption.private_pricing_tiers.length === 1}
                              onClick={() => removeDurationPricingTier(durationIndex, "private_pricing_tiers", tierIndex)}
                              aria-label={`Remove private price for ${tier.travellers} travellers`}
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        ))}
                      </div>
                      <button type="button" className="repeat-add" onClick={() => addDurationPricingTier(durationIndex, "private_pricing_tiers")}>
                        <span className="material-symbols-outlined">add</span>
                        Add private price
                      </button>
                    </section>
                    )}
                    {durationOption.pricing_variants.includes("Half Day") && <DurationVariantPricingPanel variant="Half Day" option={durationOption} durationIndex={durationIndex} slotsKey="half_day_slots" tiersKey="half_day_pricing_tiers" groupSizeOptions={groupSizeOptions} updateDurationOption={updateDurationOption} updateDurationPricingTier={updateDurationPricingTier} addDurationPricingTier={addDurationPricingTier} removeDurationPricingTier={removeDurationPricingTier} />}
                    {durationOption.pricing_variants.includes("Full Day") && <DurationVariantPricingPanel variant="Full Day" option={durationOption} durationIndex={durationIndex} slotsKey="full_day_slots" tiersKey="full_day_pricing_tiers" groupSizeOptions={groupSizeOptions} updateDurationOption={updateDurationOption} updateDurationPricingTier={updateDurationPricingTier} addDurationPricingTier={addDurationPricingTier} removeDurationPricingTier={removeDurationPricingTier} />}
                  </div>
                </section>
              ))}
            </div>
            <button type="button" className="repeat-add" onClick={addDurationOption} disabled={form.duration_options.length >= 12}>
              <span className="material-symbols-outlined">add</span>
              Add another duration
            </button>
          </fieldset>
          <fieldset className="admin-capacity-options"><legend>Group capacity</legend>{form.capacity_options.map((item, index) => <div className="admin-capacity-row" key={index}><input required type="number" min="1" max="500" value={item.value} onChange={(event) => updateCapacityOption(index, "value", event.target.value)} placeholder="20" /><span className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((variant) => <label key={variant}><input type="checkbox" checked={(item.modes || []).includes(variant)} onChange={() => toggleCapacityMode(index, variant)} /> {variant}</label>)}</span>{form.capacity_options.length > 1 && <button type="button" className="repeat-remove" onClick={() => removeCapacityOption(index)}>×</button>}</div>)}<button type="button" className="repeat-add" onClick={addCapacityOption}>+ Add group capacity</button></fieldset>
          <label>
            Availability
            <select
              value={form.schedule_type}
              onChange={(event) => update("schedule_type", event.target.value)}
            >
              <option>Daily</option>
              <option>Specific date</option>
            </select>
            <small>
              Use Daily for recurring departures; otherwise select the tour date
              below.
            </small>
            <span className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((mode) => <label key={mode}><input type="checkbox" checked={form.availability_options.some((item) => item.modes.includes(mode))} onChange={() => update("availability_options", form.availability_options.map((item) => item.modes.includes(mode) ? { ...item, modes: item.modes.filter((entry) => entry !== mode) } : { ...item, modes: [...item.modes, mode] }))} /> {mode}</label>)}</span>
          </label>
          <fieldset className="admin-availability-options"><legend>Availability by tour type</legend>{form.availability_options.map((item, index) => <div className="admin-availability-row" key={index}><select value={item.schedule_type} onChange={(event) => updateAvailabilityOption(index, "schedule_type", event.target.value)}><option>Daily</option><option>Specific date</option></select>{item.schedule_type === "Specific date" && <input type="date" value={item.departure_date} onChange={(event) => updateAvailabilityOption(index, "departure_date", event.target.value)} />}{TOUR_VARIANT_OPTIONS.map((mode) => <label key={mode}><input type="checkbox" checked={item.modes.includes(mode)} onChange={() => toggleAvailabilityMode(index, mode)} /> {mode}</label>)}</div>)}<button type="button" className="repeat-add" onClick={addAvailabilityOption}>+ Add availability</button></fieldset>
          <fieldset className="tour-time-slots-field">
            <legend>Departure time slots</legend>
            <small>Add every departure time travellers can choose from.</small>
            <div className="tour-time-slots-list">
              {form.time_slots.map((slot, index) => (
                <div key={index}>
                  <label>
                    Time {index + 1}
                    <input
                      required
                      type="time"
                      value={slot}
                      onChange={(event) => updateTimeSlot(index, event.target.value)}
                    />
                  </label>
                  <div className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((mode) => <label key={mode}><input type="checkbox" checked={form.time_slot_modes[index]?.includes(mode)} onChange={() => toggleTimeSlotMode(index, mode)} /> {mode}</label>)}</div>
                  <button
                    type="button"
                    className="repeat-remove"
                    disabled={form.time_slots.length === 1}
                    onClick={() => removeTimeSlot(index)}
                    aria-label={`Remove time slot ${index + 1}`}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="repeat-add" onClick={addTimeSlot}>
              <span className="material-symbols-outlined">add</span>
              Add another time slot
            </button>
          </fieldset>
          {form.schedule_type === "Specific date" && (
            <label>
              Departure date
              <input
                required
                type="date"
                value={form.departure_date}
                onChange={(event) =>
                  update("departure_date", event.target.value)
                }
              />
            </label>
          )}
          <label>
            Lead guide <small>(optional)</small>
            <input
              value={form.guide_name}
              onChange={(event) => update("guide_name", event.target.value)}
              placeholder="Aarav Mehta"
            />
          </label>
          <fieldset className="admin-repeat-section admin-highlights-section">
            <legend>Highlights</legend>
            <small>
              Add each highlight in display order: title on the left and the
              traveller-facing description on the right.
            </small>
            <div className="admin-highlight-list">
              {form.highlights.map((highlight, index) => (
                <div className="admin-highlight-row" key={index}>
                  <span className="admin-highlight-order">{index + 1}</span>
                  <label>
                    Highlight title
                    <input
                      value={highlight.title}
                      onChange={(event) =>
                        updateHighlight(index, "title", event.target.value)
                      }
                      placeholder="Gateway of India"
                    />
                  </label>
                  <label>
                    Description
                    <textarea
                      rows="3"
                      value={highlight.description}
                      onChange={(event) =>
                        updateHighlight(index, "description", event.target.value)
                      }
                      placeholder="Stand beneath Mumbai's most iconic monument..."
                    />
                  </label>
                  <div className="admin-highlight-actions">
                    <button
                      type="button"
                      className="repeat-move"
                      disabled={index === 0}
                      onClick={() => moveHighlight(index, -1)}
                      aria-label={`Move highlight ${index + 1} up`}
                    >
                      <span className="material-symbols-outlined">arrow_upward</span>
                    </button>
                    <button
                      type="button"
                      className="repeat-move"
                      disabled={index === form.highlights.length - 1}
                      onClick={() => moveHighlight(index, 1)}
                      aria-label={`Move highlight ${index + 1} down`}
                    >
                      <span className="material-symbols-outlined">arrow_downward</span>
                    </button>
                    <button
                      type="button"
                      className="repeat-remove"
                      disabled={form.highlights.length === 1}
                      onClick={() => removeHighlight(index)}
                      aria-label={`Remove highlight ${index + 1}`}
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="repeat-add" onClick={addHighlight}>
              <span className="material-symbols-outlined">add</span>
              Add highlight
            </button>
          </fieldset>
          <fieldset className="admin-inclusion-options">
            <legend>Inclusions</legend>
            <small>Add one inclusion per row, then select one or more tour variants.</small>
            {form.inclusion_items.map((item, index) => <div className="admin-repeat-input" key={index}><input value={item.text} onChange={(event) => updateInclusionItem(index, event.target.value)} placeholder="Local guide, water, entry fees..." /><span className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((variant) => <label key={variant}><input type="checkbox" checked={(item.modes || []).includes(variant)} onChange={() => toggleInclusionMode(index, variant)} /> {variant}</label>)}</span>{form.inclusion_items.length > 1 && <button type="button" className="repeat-remove" onClick={() => removeInclusionItem(index)}>×</button>}</div>)}
            <button type="button" className="repeat-add" onClick={addInclusionItem}>+ Add inclusion</button>
          </fieldset>
          <label>
            Gallery image URLs <small>(one URL per line)</small>
            <textarea rows="4" value={form.gallery_images} onChange={(event) => update("gallery_images", event.target.value)} placeholder="https://..." />
            <GalleryImageUploader
              files={galleryFiles}
              onAdd={(file) => setGalleryFiles((current) => appendUniqueGalleryFiles(current, [file]))}
              onRemove={removeGalleryFile}
            />
            {form.gallery_images.split("\n").map((image) => image.trim()).filter(Boolean).map((image, index) => (
              <div className="admin-gallery-item" key={`${image}-${index}`}>
                <img src={image} alt="" />
                <button type="button" className="repeat-remove" onClick={() => removeGalleryImage(index)} aria-label={`Remove gallery image ${index + 1}`}>
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))}
          </label>
          <label>
            Traveller experience video URL <small>(YouTube embed or video URL)</small>
            <input type="url" value={form.traveller_video_url} onChange={(event) => update("traveller_video_url", event.target.value)} placeholder="https://www.youtube.com/embed/..." />
            <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(event) => setVideoFile(event.target.files?.[0] || null)} />
            <small>{videoFile ? videoFile.name : "Add a video URL above or choose a replacement video."}</small>
            {tour?.traveller_video_url && !videoFile && (
              <a className="admin-saved-video-link" href={tour.traveller_video_url} target="_blank" rel="noreferrer">View saved traveller video</a>
            )}
          </label>
          <label>
            Meeting details
            <textarea rows="3" value={form.meeting_details} onChange={(event) => update("meeting_details", event.target.value)} placeholder="Meeting point, start time and end point..." />
          </label>
          <fieldset className="admin-meeting-detail-options"><legend>Meeting details by tour type</legend>{form.meeting_detail_options.map((item, index) => <div className="admin-meeting-detail-row" key={index}><textarea rows="2" value={item.text} onChange={(event) => updateMeetingDetailOption(index, "text", event.target.value)} placeholder="Meeting point, time, and ending point..." /><div className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((mode) => <label key={mode}><input type="checkbox" checked={item.modes.includes(mode)} onChange={() => toggleMeetingDetailMode(index, mode)} /> {mode}</label>)}</div>{form.meeting_detail_options.length > 1 && <button type="button" className="repeat-remove" onClick={() => removeMeetingDetailOption(index)}>Remove</button>}</div>)}<button type="button" className="repeat-add" onClick={addMeetingDetailOption}>+ Add meeting detail</button></fieldset>
          <fieldset className="admin-meeting-locations">
            <legend>Start and end meeting locations</legend>
            <small>In Google Maps, search the location, tap <b>Share</b>, then copy and paste its link here. Both map links are optional.</small>
            <div className="admin-meeting-location-list">
              {form.meeting_locations.map((location, index) => (
                <section
                  className="admin-meeting-location"
                  key={index}
                  ref={(element) => { meetingLocationRefs.current[index] = element; }}
                >
                  <div className="admin-meeting-location-heading">
                    <b>{form.meeting_locations.length > 1 ? `Meeting location ${index + 1}` : "Meeting location"}</b>
                    <div className="admin-mode-toggles">{TOUR_VARIANT_OPTIONS.map((mode) => <label key={mode}><input type="checkbox" checked={(location.modes || []).includes(mode)} onChange={() => updateMeetingLocation(index, "modes", (location.modes || []).includes(mode) ? (location.modes || []).filter((item) => item !== mode) : [...(location.modes || []), mode])} /> {mode}</label>)}</div>
                    {form.meeting_locations.length > 1 && (
                      <button
                        type="button"
                        className="repeat-remove"
                        onClick={() => removeMeetingLocation(index)}
                        aria-label={`Remove meeting location ${index + 1}`}
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="admin-meeting-location-fields">
                    <label>
                      Start meeting point
                      <input value={location.start_meeting_point} onChange={(event) => updateMeetingLocation(index, "start_meeting_point", event.target.value)} placeholder="e.g. Gateway of India entrance" />
                    </label>
                    <label>
                      Start Google Maps link
                      <input type="url" value={location.start_meeting_map_url} onChange={(event) => updateMeetingLocation(index, "start_meeting_map_url", event.target.value)} placeholder="https://maps.app.goo.gl/..." />
                    </label>
                    <label>
                      End meeting point
                      <input value={location.end_meeting_point} onChange={(event) => updateMeetingLocation(index, "end_meeting_point", event.target.value)} placeholder="e.g. Chhatrapati Shivaji Maharaj Terminus" />
                    </label>
                    <label>
                      End Google Maps link
                      <input type="url" value={location.end_meeting_map_url} onChange={(event) => updateMeetingLocation(index, "end_meeting_map_url", event.target.value)} placeholder="https://maps.app.goo.gl/..." />
                    </label>
                  </div>
                </section>
              ))}
            </div>
            <button
              type="button"
              className="repeat-add"
              onClick={addMeetingLocation}
              disabled={form.meeting_locations.length >= 10}
            >
              <span className="material-symbols-outlined" aria-hidden="true">add</span>
              Add another meeting
            </button>
          </fieldset>
          <fieldset className="admin-repeat-section">
            <legend>FAQs</legend>
            <small>Add questions on the left and their answers on the right.</small>
            <div className="admin-faq-review-list">
              {form.faq_items.map((faq, index) => (
                <div className="admin-faq-review-row" key={index}>
                  <label>
                    Question
                    <input
                      value={faq.question}
                      onChange={(event) => updateFaq(index, "question", event.target.value)}
                      placeholder="Can this tour be customised?"
                    />
                  </label>
                  <label>
                    Answer
                    <textarea
                      rows="3"
                      value={faq.answer}
                      onChange={(event) => updateFaq(index, "answer", event.target.value)}
                      placeholder="Explain the available options."
                    />
                  </label>
                  <button
                    type="button"
                    className="repeat-remove"
                    disabled={form.faq_items.length === 1}
                    onClick={() => removeFaq(index)}
                    aria-label={`Remove FAQ ${index + 1}`}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="repeat-add" onClick={addFaq}>
              <span className="material-symbols-outlined">add</span>
              Add FAQ
            </button>
          </fieldset>
          <fieldset className="admin-repeat-section">
            <legend>Reviews</legend>
            <small>Add reviews for this tour. Choose up to three from the Reviews dashboard for the home page.</small>
            <div className="admin-faq-review-list">
              {form.review_items.map((review, index) => (
                <div className="admin-review-edit-row" key={review.id || index}>
                  <label>
                    Traveller name
                    <input
                      value={review.name}
                      onChange={(event) => updateReview(index, "name", event.target.value)}
                    />
                  </label>
                  <label>
                    Rating (1–5)
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="1"
                      required
                      value={review.rating}
                      onChange={(event) => updateReview(index, "rating", event.target.value === "" ? "" : Number(event.target.value))}
                    />
                  </label>
                  <label>
                    Review heading
                    <input
                      maxLength="180"
                      value={review.review_heading}
                      onChange={(event) => updateReview(index, "review_heading", event.target.value)}
                      placeholder="A short review title"
                    />
                  </label>
                  <label>
                    Date
                    <input
                      value={review.date}
                      onChange={(event) => updateReview(index, "date", event.target.value)}
                      placeholder="Month and year or full date"
                    />
                  </label>
                  <label>
                    Source
                    <select
                      value={review.source}
                      onChange={(event) => updateReviewSource(index, event.target.value)}
                    >
                      <option value="">Select a source</option>
                      <option value="Tripadvisor">Tripadvisor</option>
                      <option value="Google">Google</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  {review.source === "Other" && (
                    <label>
                      Custom source
                      <input
                        maxLength="100"
                        required={Boolean(review.name || review.review_point)}
                        value={review.source_custom}
                        onChange={(event) => updateReview(index, "source_custom", event.target.value)}
                        placeholder="Enter another review source"
                      />
                    </label>
                  )}
                  <label>
                    Guide rating (1–5)
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="1"
                      required
                      value={review.guide_rating}
                      onChange={(event) => updateReview(index, "guide_rating", event.target.value === "" ? "" : Number(event.target.value))}
                    />
                  </label>
                  <label>
                    Meeting or pickup rating (1–5)
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="1"
                      required
                      value={review.meeting_or_pickup_rating}
                      onChange={(event) => updateReview(index, "meeting_or_pickup_rating", event.target.value === "" ? "" : Number(event.target.value))}
                    />
                  </label>
                  <label>
                    Value for money rating (1–5)
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="1"
                      required
                      value={review.value_for_money_rating}
                      onChange={(event) => updateReview(index, "value_for_money_rating", event.target.value === "" ? "" : Number(event.target.value))}
                    />
                  </label>
                  <label>
                    Source link
                    <input
                      type="url"
                      value={review.link}
                      onChange={(event) => updateReview(index, "link", event.target.value)}
                      placeholder="https://"
                    />
                  </label>
                  <label className="admin-review-point-field">
                    Review point
                    <textarea
                      rows="3"
                      value={review.review_point}
                      onChange={(event) => updateReview(index, "review_point", event.target.value)}
                    />
                  </label>
                  <button
                    type="button"
                    className="repeat-remove"
                    onClick={() => removeReview(index)}
                    aria-label={`Remove review ${index + 1}`}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="repeat-add" onClick={addReview}>
              <span className="material-symbols-outlined">add</span>
              Add a review
            </button>
          </fieldset>
          <label>
            Badge <small>(optional)</small>
            <input
              value={form.tag}
              onChange={(event) => update("tag", event.target.value)}
              placeholder="Best Seller"
            />
          </label>
          <div className="admin-tour-toggles">
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => update("featured", event.target.checked)}
              />
              <span>Feature this tour</span>
            </label>
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.dark}
                onChange={(event) => update("dark", event.target.checked)}
              />
              <span>Use dark booking button</span>
            </label>
            <label className="admin-tour-toggle">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) => update("published", event.target.checked)}
              />
              <span>Publish immediately</span>
            </label>
          </div>
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : tour ? "Update tour" : "Save tour"}
          </button>
          {status && <p className="admin-status">{status}</p>}
        </form>
      </section>
    </main>
  );
}

const multiDayCategoryOptions = [
  "Food",
  "Heritage",
  "Culture",
  "Adventure",
  "Community",
  "Nature",
  "Wellness",
  "Wildlife",
  "Festival",
  "City",
  "North India",
  "South India",
];
const multiDayLanguageOptions = ["English", "Hindi", "French", "German", "Spanish"];
const multiDayTransportOptions = [
  "Private vehicle",
  "Train",
  "Domestic flight",
  "Boat",
  "Walking",
];
const multiDayActivityOptions = [
  "Guided sightseeing",
  "Food experience",
  "Cooking class",
  "Cultural performance",
  "Community visit",
  "Nature walk",
];
const multiDayDestinationSuggestions = [
  "Delhi", "Agra", "Jaipur", "Udaipur", "Jodhpur", "Mumbai", "Kochi", "Munnar",
  "Alleppey", "Goa", "Leh", "Srinagar", "Varanasi", "Kolkata", "Bengaluru",
];
const multiDayWizardSteps = [
  [1, "Overview", "explore"],
  [2, "Route & itinerary", "map"],
  [3, "Inclusions", "inventory_2"],
  [4, "Pricing", "payments"],
  [5, "Media & publish", "publish"],
];

const newMultiDayDestination = () => ({ city: "", nights: 1 });
const newMultiDayItineraryDay = (day) => ({
  day,
  title: "",
  location: "",
  overnight_location: "",
  summary: "",
  transport: [],
  activities: [],
  included: "",
  optional: "",
});
const splitTourList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

function MultiDayTourEditor({ tour, session, onCancel, onSaved }) {
  const [form, setForm] = useState(() => ({
    title: tour?.title || "",
    description: tour?.description || "",
    image_url: tour?.image_url || "",
    mode: tour?.mode || "Private",
    category: tour?.category || "Food",
    categories: tour?.categories?.length ? tour.categories : [tour?.category || "Food"],
    start_city: tour?.start_city || "",
    end_city: tour?.end_city || "",
    duration_days: tour?.duration_days || "",
    duration_nights: tour?.duration_nights ?? "",
    physicality: tour?.physicality || "Moderate",
    languages: tour?.languages?.length ? tour.languages : ["English"],
    capacity: tour?.capacity || 10,
    schedule_type: tour?.schedule_type || "Daily",
    departure_date: tour?.departure_date || "",
    guide_name: tour?.guide_name || "",
    highlights: (tour?.highlights || []).join(", "),
    destinations: tour?.destinations?.length ? tour.destinations : [newMultiDayDestination(), newMultiDayDestination()],
    itinerary: tour?.itinerary?.length
      ? tour.itinerary.map((item) => ({
          ...item,
          transport: item.transport || [],
          activities: item.activities || [],
          included: (item.included || []).join(", "),
          optional: (item.optional || []).join(", "),
        }))
      : [newMultiDayItineraryDay(1)],
    inclusion_groups: tour?.inclusion_groups?.length
      ? tour.inclusion_groups.map((group) => ({ ...group, items: (group.items || []).join(", ") }))
      : [
          { title: "Meals", items: "" },
          { title: "Transport", items: "" },
          { title: "Accommodation", items: "" },
          { title: "Activities", items: "" },
        ],
    exclusions: (tour?.exclusions || []).join(", "),
    pricing_model: tour?.pricing?.pricing_model || "fixed_per_person",
    pricing_tiers: tour?.pricing?.tiers?.length
      ? tour.pricing.tiers
      : [{ travellers: 2, price_per_person: tour?.price || "" }],
    price: tour?.price || "",
    booking_type: tour?.availability?.booking_type || "Private on request",
    min_travellers: tour?.availability?.min_travellers || 2,
    max_travellers: tour?.availability?.max_travellers || tour?.capacity || 10,
    customizable: tour?.availability?.customizable ?? true,
    gallery_images: (tour?.gallery_images || []).join("\n"),
    meeting_details: tour?.meeting_details || "",
    meeting_locations: Array.isArray(tour?.meeting_locations) ? tour.meeting_locations : [],
    traveller_video_url: tour?.traveller_video_url || "",
    faq_items: tour?.faq_items?.length ? tour.faq_items : [{ question: "", answer: "" }],
    tag: tour?.tag || "",
    featured: tour?.featured || false,
    dark: tour?.dark || false,
    published: tour?.published ?? true,
  }));
  const [imageFile, setImageFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const update = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const removeGalleryImage = (index) => {
    const images = form.gallery_images.split("\n").map((image) => image.trim()).filter(Boolean);
    update("gallery_images", images.filter((_, imageIndex) => imageIndex !== index).join("\n"));
  };
  const removeGalleryFile = (index) => {
    setGalleryFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
  };
  const updateListItem = (field, index, key, value) =>
    setForm((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }));
  const removeListItem = (field, index) =>
    setForm((current) => ({
      ...current,
      [field]: current[field].filter((_, itemIndex) => itemIndex !== index),
    }));
  const addListItem = (field, item) =>
    setForm((current) => ({ ...current, [field]: [...current[field], item] }));
  const validateStep = (step) => {
    if (step === 1) {
      if (!form.title.trim() || !form.description.trim() || !form.start_city.trim() || !form.end_city.trim() || !form.duration_days || !form.duration_nights) {
        return "Complete the journey title, description, route and duration before continuing.";
      }
      if (!tour && !imageFile) return "Add a cover image before continuing.";
    }
    if (step === 2) {
      if (form.destinations.length < 2 || form.destinations.some((item) => !item.city.trim())) {
        return "Add at least two route stops, with a destination selected for each one.";
      }
      if (!form.itinerary.length || form.itinerary.some((item) => !item.title.trim() || !item.location.trim())) {
        return "Add a title and location for every itinerary day.";
      }
    }
    if (step === 4) {
      if (!form.price || Number(form.price) <= 0) return "Enter a starting price per traveller.";
      if (form.pricing_model === "per_person_by_group_size" && form.pricing_tiers.some((tier) => !tier.price_per_person)) {
        return "Enter a price for every group-size tier, or remove the empty tier.";
      }
    }
    if (step === 3) {
      if (form.schedule_type === "Specific date" && !form.departure_date) return "Choose the scheduled departure date.";
      if (Number(form.min_travellers) > Number(form.max_travellers)) return "Maximum travellers must be at least the minimum traveller count.";
    }
    return "";
  };
  const continueWizard = () => {
    const validationMessage = validateStep(activeStep);
    if (validationMessage) {
      setStatus(validationMessage);
      return;
    }
    setStatus("");
    setActiveStep((current) => Math.min(current + 1, multiDayWizardSteps.length));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const submit = async (event) => {
    event.preventDefault();
    for (const step of multiDayWizardSteps.map(([number]) => number)) {
      const validationMessage = validateStep(step);
      if (validationMessage) {
        setStatus(validationMessage);
        setActiveStep(step);
        return;
      }
    }
    setSaving(true);
    setStatus("");
    const categories = [...new Set([form.category, ...form.categories].filter(Boolean))];
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      image_url: form.image_url,
      city: `${form.start_city.trim()} to ${form.end_city.trim()}`,
      mode: form.mode,
      trip_type: "Multi-Day Trip",
      category: form.category,
      categories,
      start_city: form.start_city.trim(),
      end_city: form.end_city.trim(),
      duration: `${form.duration_days} days / ${form.duration_nights} nights`,
      duration_days: Number(form.duration_days),
      duration_nights: Number(form.duration_nights),
      languages: form.languages,
      physicality: form.physicality,
      price: Number(form.price),
      capacity: Number(form.capacity),
      schedule_type: form.schedule_type,
      departure_date:
        form.schedule_type === "Specific date" ? form.departure_date || null : null,
      start_time: null,
      guide_name: form.guide_name.trim() || null,
      highlights: splitTourList(form.highlights),
      destinations: form.destinations
        .filter((item) => item.city.trim())
        .map((item) => ({ city: item.city.trim(), nights: Number(item.nights) })),
      itinerary: form.itinerary
        .filter((item) => item.title.trim() && item.location.trim())
        .map((item, index) => ({
          day: index + 1,
          title: item.title.trim(),
          location: item.location.trim(),
          overnight_location: item.overnight_location.trim() || null,
          summary: item.summary.trim(),
          transport: item.transport,
          activities: item.activities,
          included: splitTourList(item.included),
          optional: splitTourList(item.optional),
        })),
      inclusions: form.inclusion_groups.flatMap((group) => splitTourList(group.items)),
      inclusion_groups: form.inclusion_groups.map((group) => ({
        title: group.title,
        items: splitTourList(group.items),
      })),
      exclusions: splitTourList(form.exclusions),
      pricing: {
        currency: "INR",
        pricing_model: form.pricing_model,
        tiers:
          form.pricing_model === "per_person_by_group_size"
            ? form.pricing_tiers
                .filter((tier) => tier.price_per_person)
                .map((tier) => ({
                  travellers: Number(tier.travellers),
                  price_per_person: Number(tier.price_per_person),
                }))
            : [],
      },
      availability: {
        booking_type: form.booking_type,
        min_travellers: Number(form.min_travellers),
        max_travellers: Number(form.max_travellers),
        customizable: form.customizable,
      },
      gallery_images: form.gallery_images
        .split("\n")
        .map((image) => image.trim())
        .filter(Boolean),
      meeting_details: form.meeting_details.trim(),
      meeting_locations: form.meeting_locations,
      traveller_video_url: form.traveller_video_url.trim() || null,
      private_price: form.mode === "Private" ? Number(form.price) : null,
      faq_items: form.faq_items
        .filter((item) => item.question.trim() && item.answer.trim())
        .map((item) => ({ question: item.question.trim(), answer: item.answer.trim() })),
      review_items: tour?.review_items || [],
      tag: form.tag.trim() || null,
      featured: form.featured,
      dark: form.dark,
      published: form.published,
    };
    try {
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);
        const uploadResponse = await fetch(`${apiBaseUrl}/api/admin/tour-images`, {
          method: "POST",
          headers: { Authorization: `Bearer ${session.token}` },
          body: uploadData,
        });
        const uploadBody = await uploadResponse.json();
        if (!uploadResponse.ok)
          throw new Error(
            formatApiError(uploadBody.detail, "Unable to upload the tour image."),
          );
        payload.image_url = uploadBody.image_url;
      } else if (!tour) {
        throw new Error("Please choose a cover image for this multi-day tour.");
      }
      if (galleryFiles.length) {
        const uploadedImages = await Promise.all(
          galleryFiles.map(async (file) => {
            const uploadData = new FormData();
            uploadData.append("image", file);
            const response = await fetch(`${apiBaseUrl}/api/admin/tour-images`, {
              method: "POST",
              headers: { Authorization: `Bearer ${session.token}` },
              body: uploadData,
            });
            const body = await response.json();
            if (!response.ok)
              throw new Error(
                formatApiError(body.detail, "Unable to upload a gallery image."),
              );
            return body.image_url;
          }),
        );
        payload.gallery_images = [...payload.gallery_images, ...uploadedImages];
      }
      if (videoFile) {
        const uploadData = new FormData();
        uploadData.append("video", videoFile);
        const response = await fetch(`${apiBaseUrl}/api/admin/tour-videos`, {
          method: "POST",
          headers: { Authorization: `Bearer ${session.token}` },
          body: uploadData,
        });
        const body = await response.json();
        if (!response.ok)
          throw new Error(
            formatApiError(body.detail, "Unable to upload the traveller video."),
          );
        payload.traveller_video_url = body.video_url;
      }
      const response = await fetch(`${apiBaseUrl}/api/admin/tours${tour ? `/${tour.id}` : ""}`, {
        method: tour ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(
          formatApiError(body.detail, "Unable to save the multi-day tour."),
        );
      onSaved(body);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <main className="top-space">
      <section className="section admin-editor multi-day-editor">
        <div className="admin-heading">
          <div>
            <Eyebrow>Multi-day journey builder</Eyebrow>
            <h1>{tour ? "Edit multi-day tour" : "Add multi-day tour"}</h1>
            <p className="lead">Build the route, itinerary, inclusions, availability and pricing travellers need before they enquire.</p>
          </div>
          <button className="text-button" onClick={onCancel}>Back to dashboard</button>
        </div>
        <form className="contact-form multi-day-form" onSubmit={submit} noValidate>
          <nav className="multi-day-wizard-progress" aria-label="Multi-day tour form steps">
            {multiDayWizardSteps.map(([number, label, icon]) => (
              <button
                key={number}
                type="button"
                className={number === activeStep ? "active" : number < activeStep ? "complete" : ""}
                onClick={() => {
                  if (number <= activeStep) {
                    setStatus("");
                    setActiveStep(number);
                  }
                }}
                disabled={number > activeStep}
                aria-current={number === activeStep ? "step" : undefined}
              >
                <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
                <span><b>{number}</b>{label}</span>
              </button>
            ))}
          </nav>
          <section className={`multi-day-form-section ${activeStep === 1 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading">
              <span className="material-symbols-outlined">explore</span>
              <div><h2>Journey essentials</h2><p>Give the tour a clear route and identity.</p></div>
            </div>
            <div className="multi-day-form-grid">
              <label>Tour title<input required value={form.title} onChange={(event) => update("title", event.target.value)} placeholder="e.g. India Culinary & Culture Journey" /></label>
              <label>Tour style<select value={form.mode} onChange={(event) => update("mode", event.target.value)}><option>Private</option><option>Shared</option></select></label>
              <label>Primary category<select value={form.category} onChange={(event) => update("category", event.target.value)}>{multiDayCategoryOptions.map((item) => <option key={item}>{item === "Festival" ? "Festive" : item}</option>)}</select></label>
              <label>All categories <small>Choose every relevant category</small><select multiple value={form.categories} onChange={(event) => update("categories", Array.from(event.target.selectedOptions, (option) => option.value))}>{multiDayCategoryOptions.map((item) => <option key={item}>{item === "Festival" ? "Festive" : item}</option>)}</select></label>
              <label>Starting city<input required list="multi-day-cities" value={form.start_city} onChange={(event) => update("start_city", event.target.value)} placeholder="Delhi" /></label>
              <label>Ending city<input required list="multi-day-cities" value={form.end_city} onChange={(event) => update("end_city", event.target.value)} placeholder="Goa" /></label>
              <label>Duration in days<input required type="number" min="2" max="365" value={form.duration_days} onChange={(event) => update("duration_days", event.target.value)} /></label>
              <label>Duration in nights<input required type="number" min="1" max="364" value={form.duration_nights} onChange={(event) => update("duration_nights", event.target.value)} /></label>
              <label>Physicality<select value={form.physicality} onChange={(event) => update("physicality", event.target.value)}><option>Low</option><option>Moderate</option><option>High</option></select></label>
              <label>Tour languages <small>Choose all that apply</small><select multiple value={form.languages} onChange={(event) => update("languages", Array.from(event.target.selectedOptions, (option) => option.value))}>{multiDayLanguageOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <label className="multi-day-wide-field">Short description<textarea required rows="4" value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Describe the journey, its pace and what makes it special." /></label>
            <label className="multi-day-wide-field">Journey highlights <small>Separate with commas</small><input value={form.highlights} onChange={(event) => update("highlights", event.target.value)} placeholder="Regional food experiences, heritage landmarks, community visits" /></label>
            <label className="multi-day-wide-field">Cover image<input required={!tour} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setImageFile(event.target.files?.[0] || null)} /><small>{imageFile ? imageFile.name : tour ? "Leave empty to keep the current cover image." : "JPEG, PNG, or WebP, up to 5 MB."}</small></label>
          </section>

          <section className={`multi-day-form-section ${activeStep === 2 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">map</span><div><h2>Route stops</h2><p>Add each overnight destination in travel order.</p></div></div>
            <div className="multi-day-repeat-list">
              {form.destinations.map((destination, index) => <div className="multi-day-repeat-row route-stop" key={`${index}-${destination.city}`}><b>{index + 1}</b><label>Destination<input required list="multi-day-cities" value={destination.city} onChange={(event) => updateListItem("destinations", index, "city", event.target.value)} placeholder="Jaipur" /></label><label>Nights<select value={destination.nights} onChange={(event) => updateListItem("destinations", index, "nights", event.target.value)}>{Array.from({ length: 31 }, (_, night) => <option key={night} value={night}>{night}</option>)}</select></label><button type="button" className="repeat-remove" disabled={form.destinations.length <= 2} onClick={() => removeListItem("destinations", index)} aria-label="Remove route stop"><span className="material-symbols-outlined">delete</span></button></div>)}
            </div>
            <button type="button" className="repeat-add" onClick={() => addListItem("destinations", newMultiDayDestination())}><span className="material-symbols-outlined">add</span>Add destination</button>
          </section>

          <section className={`multi-day-form-section ${activeStep === 2 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">calendar_month</span><div><h2>Day-by-day itinerary</h2><p>Each entry appears in the traveller itinerary.</p></div></div>
            <div className="multi-day-itinerary-list">
              {form.itinerary.map((item, index) => <article className="multi-day-itinerary-editor" key={`${index}-${item.day}`}><div className="itinerary-editor-head"><b>Day {index + 1}</b><button type="button" className="repeat-remove" disabled={form.itinerary.length === 1} onClick={() => removeListItem("itinerary", index)}><span className="material-symbols-outlined">delete</span>Remove</button></div><div className="multi-day-form-grid"><label>Day title<input required value={item.title} onChange={(event) => updateListItem("itinerary", index, "title", event.target.value)} placeholder="Arrival in Delhi" /></label><label>Location<input required list="multi-day-cities" value={item.location} onChange={(event) => updateListItem("itinerary", index, "location", event.target.value)} placeholder="Delhi" /></label><label>Overnight location<input list="multi-day-cities" value={item.overnight_location} onChange={(event) => updateListItem("itinerary", index, "overnight_location", event.target.value)} placeholder="Delhi" /></label><label>Transport <small>Choose all that apply</small><select multiple value={item.transport} onChange={(event) => updateListItem("itinerary", index, "transport", Array.from(event.target.selectedOptions, (option) => option.value))}>{multiDayTransportOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label>Activities <small>Choose all that apply</small><select multiple value={item.activities} onChange={(event) => updateListItem("itinerary", index, "activities", Array.from(event.target.selectedOptions, (option) => option.value))}>{multiDayActivityOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label>Included on this day <small>Separate with commas</small><input value={item.included} onChange={(event) => updateListItem("itinerary", index, "included", event.target.value)} placeholder="Hotel, breakfast, guide" /></label></div><label className="multi-day-wide-field">Day summary<textarea rows="3" value={item.summary} onChange={(event) => updateListItem("itinerary", index, "summary", event.target.value)} placeholder="Describe the day’s pace, experiences and important moments." /></label><label className="multi-day-wide-field">Optional experiences <small>Separate with commas</small><input value={item.optional} onChange={(event) => updateListItem("itinerary", index, "optional", event.target.value)} placeholder="Boat ride, spa treatment" /></label></article>)}
            </div>
            <button type="button" className="repeat-add" onClick={() => addListItem("itinerary", newMultiDayItineraryDay(form.itinerary.length + 1))}><span className="material-symbols-outlined">add</span>Add itinerary day</button>
          </section>

          <section className={`multi-day-form-section ${activeStep === 3 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">inventory_2</span><div><h2>Inclusions and availability</h2><p>Set clear expectations before guests enquire.</p></div></div>
            <div className="multi-day-inclusion-grid">{form.inclusion_groups.map((group, index) => <label key={group.title}>{group.title}<textarea rows="3" value={group.items} onChange={(event) => updateListItem("inclusion_groups", index, "items", event.target.value)} placeholder="Separate included items with commas" /></label>)}</div>
            <label className="multi-day-wide-field">Not included <small>Separate with commas</small><input value={form.exclusions} onChange={(event) => update("exclusions", event.target.value)} placeholder="International flights, optional activities, personal expenses" /></label>
            <div className="multi-day-form-grid"><label>Availability<select value={form.booking_type} onChange={(event) => update("booking_type", event.target.value)}><option>Scheduled</option><option>On request</option><option>Private on request</option></select></label><label>Departure schedule<select value={form.schedule_type} onChange={(event) => update("schedule_type", event.target.value)}><option>Daily</option><option>Specific date</option></select></label>{form.schedule_type === "Specific date" && <label>Departure date<input required type="date" value={form.departure_date} onChange={(event) => update("departure_date", event.target.value)} /></label>}<label>Minimum travellers<input required type="number" min="1" max="500" value={form.min_travellers} onChange={(event) => update("min_travellers", event.target.value)} /></label><label>Maximum travellers<input required type="number" min="1" max="500" value={form.max_travellers} onChange={(event) => update("max_travellers", event.target.value)} /></label><label>Lead guide <small>Optional</small><input value={form.guide_name} onChange={(event) => update("guide_name", event.target.value)} placeholder="Aarav Mehta" /></label></div>
            <label className="checkbox-field"><input type="checkbox" checked={form.customizable} onChange={(event) => update("customizable", event.target.checked)} /> This route can be customised for private bookings</label>
          </section>

          <section className={`multi-day-form-section ${activeStep === 4 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">payments</span><div><h2>Pricing</h2><p>Show a base price or define group-size price tiers.</p></div></div>
            <div className="multi-day-form-grid"><label>Pricing type<select value={form.pricing_model} onChange={(event) => update("pricing_model", event.target.value)}><option value="fixed_per_person">Fixed price per person</option><option value="per_person_by_group_size">Price by group size</option><option value="on_request">On request</option></select></label><label>Starting price per person (INR)<input required type="number" min="1" step="1" value={form.price} onChange={(event) => update("price", event.target.value)} /></label></div>
            {form.pricing_model === "per_person_by_group_size" && <><div className="multi-day-price-tiers">{form.pricing_tiers.map((tier, index) => <div className="multi-day-repeat-row" key={index}><label>Travellers<select value={tier.travellers} onChange={(event) => updateListItem("pricing_tiers", index, "travellers", event.target.value)}>{Array.from({ length: 20 }, (_, count) => <option key={count + 1} value={count + 1}>{count + 1}</option>)}</select></label><label>Price per person (INR)<input required type="number" min="1" step="1" value={tier.price_per_person} onChange={(event) => updateListItem("pricing_tiers", index, "price_per_person", event.target.value)} /></label><button type="button" className="repeat-remove" disabled={form.pricing_tiers.length === 1} onClick={() => removeListItem("pricing_tiers", index)}><span className="material-symbols-outlined">delete</span></button></div>)}</div><button type="button" className="repeat-add" onClick={() => addListItem("pricing_tiers", { travellers: form.pricing_tiers.length + 2, price_per_person: "" })}><span className="material-symbols-outlined">add</span>Add price tier</button></>}
          </section>

          <section className={`multi-day-form-section ${activeStep === 5 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">photo_library</span><div><h2>Media and traveller details</h2><p>Add optional media and practical information.</p></div></div>
            <label className="multi-day-wide-field">Gallery image URLs <small>One URL per line</small><textarea rows="4" value={form.gallery_images} onChange={(event) => update("gallery_images", event.target.value)} placeholder="https://..." /></label>
            <div className="multi-day-wide-field">
              <span>Or upload gallery images</span>
              <GalleryImageUploader
                files={galleryFiles}
                onAdd={(file) => setGalleryFiles((current) => appendUniqueGalleryFiles(current, [file]))}
                onRemove={removeGalleryFile}
              />
            </div>
            {form.gallery_images.split("\n").map((image) => image.trim()).filter(Boolean).map((image, index) => (
              <div className="admin-gallery-item" key={`${image}-${index}`}>
                <img src={image} alt="" />
                <button type="button" className="repeat-remove" onClick={() => removeGalleryImage(index)} aria-label={`Remove gallery image ${index + 1}`}>
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))}
            <label className="multi-day-wide-field">Traveller experience video <small>Optional URL or upload</small><input type="url" value={form.traveller_video_url} onChange={(event) => update("traveller_video_url", event.target.value)} placeholder="https://www.youtube.com/embed/..." /><input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(event) => setVideoFile(event.target.files?.[0] || null)} /></label>
            <label className="multi-day-wide-field">Meeting and joining details<textarea rows="3" value={form.meeting_details} onChange={(event) => update("meeting_details", event.target.value)} placeholder="Arrival airport, meeting time, joining instructions and end point." /></label>
          </section>

          <section className={`multi-day-form-section ${activeStep === 5 ? "is-active" : ""}`}>
            <div className="multi-day-form-section-heading"><span className="material-symbols-outlined">help</span><div><h2>FAQs and publishing</h2><p>Answer common questions before publishing.</p></div></div>
            {form.faq_items.map((faq, index) => <div className="multi-day-faq-row" key={index}><label>Question<input value={faq.question} onChange={(event) => updateListItem("faq_items", index, "question", event.target.value)} placeholder="Can this tour be customised?" /></label><label>Answer<textarea rows="2" value={faq.answer} onChange={(event) => updateListItem("faq_items", index, "answer", event.target.value)} placeholder="Explain the available options." /></label><button type="button" className="repeat-remove" disabled={form.faq_items.length === 1} onClick={() => removeListItem("faq_items", index)}><span className="material-symbols-outlined">delete</span></button></div>)}
            <button type="button" className="repeat-add" onClick={() => addListItem("faq_items", { question: "", answer: "" })}><span className="material-symbols-outlined">add</span>Add FAQ</button>
            <div className="multi-day-form-grid"><label>Badge <small>Optional</small><input value={form.tag} onChange={(event) => update("tag", event.target.value)} placeholder="Signature journey" /></label></div>
            <div className="multi-day-checkboxes"><label><input type="checkbox" checked={form.featured} onChange={(event) => update("featured", event.target.checked)} /> Feature this tour</label><label><input type="checkbox" checked={form.dark} onChange={(event) => update("dark", event.target.checked)} /> Use dark booking button</label><label><input type="checkbox" checked={form.published} onChange={(event) => update("published", event.target.checked)} /> Publish immediately</label></div>
          </section>
          <datalist id="multi-day-cities">{multiDayDestinationSuggestions.map((city) => <option key={city} value={city} />)}</datalist>
          <div className="multi-day-wizard-actions">
            <button className="text-button" type="button" onClick={onCancel}>Cancel</button>
            <div>
              {activeStep > 1 && <button className="outline-button" type="button" onClick={() => { setStatus(""); setActiveStep((current) => current - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back</button>}
              {activeStep < multiDayWizardSteps.length ? (
                <button className="primary-button" type="button" onClick={continueWizard}>Continue</button>
              ) : (
                <button className="primary-button" type="submit" disabled={saving}>{saving ? "Saving multi-day tour..." : tour ? "Update multi-day tour" : "Save multi-day tour"}</button>
              )}
            </div>
          </div>
          {status && <p className="admin-status">{status}</p>}
        </form>
      </section>
    </main>
  );
}

function AdminDashboard({ session, onTourSaved, onTourDeleted }) {
  const [activeTab, setActiveTab] = useState("tours");
  const [tours, setTours] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [screen, setScreen] = useState("list");
  const [selectedTour, setSelectedTour] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const headers = { Authorization: `Bearer ${session.token}` };
  const loadDashboard = async () => {
    setLoading(true);
    setStatus("");
    try {
      const responses = await Promise.all(
        [
          "/api/admin/tours",
          "/api/admin/contact-enquiries",
          "/api/admin/custom-journeys",
        ].map((path) => fetch(`${apiBaseUrl}${path}`, { headers })),
      );
      const bodies = await Promise.all(
        responses.map((response) => response.json()),
      );
      if (responses.some((response) => !response.ok))
        throw new Error(
          formatApiError(
            bodies.find((body) => body.detail)?.detail,
            "Unable to load the dashboard.",
          ),
        );
      setTours(bodies[0]);
      setEnquiries(bodies[1]);
      setJourneys(bodies[2]);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadDashboard();
  }, []);
  const saved = (tour) => {
    setTours((current) => [
      tour,
      ...current.filter((item) => item.id !== tour.id),
    ]);
    onTourSaved(tour);
    setScreen("list");
    setSelectedTour(null);
  };
  const removeTour = async (tour) => {
    if (!window.confirm(`Delete “${tour.title}”? This cannot be undone.`))
      return;
    try {
      const response = await fetch(`${apiBaseUrl}/api/admin/tours/${tour.id}`, {
        method: "DELETE",
        headers,
      });
      if (!response.ok) throw new Error("Unable to delete the tour.");
      setTours((current) => current.filter((item) => item.id !== tour.id));
      onTourDeleted(tour.id);
    } catch (error) {
      setStatus(error.message);
    }
  };
  if (screen !== "list")
    return (
      <TourEditorV2
        tour={selectedTour}
        session={session}
        onCancel={() => {
          setScreen("list");
          setSelectedTour(null);
        }}
        onSaved={saved}
      />
    );
  const tabs = [
    ["tours", "Tours", tours.length],
    ["enquiries", "Enquiries", enquiries.length],
    ["journeys", "Custom journeys", journeys.length],
  ];
  return (
    <main className="top-space">
      <section className="section admin-dashboard">
        <div className="admin-heading">
          <div>
            <Eyebrow>Private management</Eyebrow>
            <h1 className="sr-only">Admin workspace</h1>
            <p className="lead">
              Manage tours, traveller enquiries and tailor-made journeys from
              one place.
            </p>
          </div>
          {activeTab === "tours" && (
            <button
              className="primary-button"
              onClick={() => setScreen("create")}
            >
              Add a tour →
            </button>
          )}
        </div>
        <div className="admin-tabs">
          {tabs.map(([id, label, count]) => (
            <button
              key={id}
              className={activeTab === id ? "active" : ""}
              onClick={() => setActiveTab(id)}
            >
              {label}
              <span>{count}</span>
            </button>
          ))}
        </div>
        {status && <p className="admin-status">{status}</p>}
        {loading ? (
          <p className="lead">Loading dashboard…</p>
        ) : activeTab === "tours" ? (
          tours.length === 0 ? (
            <div className="admin-empty">
              <h2>No tours yet</h2>
              <p>Add your first tour to make it available on the website.</p>
              <button
                className="outline-button"
                onClick={() => setScreen("create")}
              >
                Add your first tour
              </button>
            </div>
          ) : (
            <div className="admin-tour-grid">
              {tours.map((tour) => (
                <article className="admin-tour-card" key={tour.id}>
                  <img src={tour.image_url} alt="" />
                  <div className="admin-card-copy">
                    <div>
                      <span>{tour.published ? "Published" : "Draft"}</span>
                      <span>{tour.mode}</span>
                      <span>{formatTripType(tour.trip_type)}</span>
                    </div>
                    <h2>{tour.title}</h2>
                    <p>
                      {tour.city} · {tour.duration} · ₹
                      {Number(tour.price).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="admin-card-actions">
                    <button
                      onClick={() => {
                        setSelectedTour(tour);
                        setScreen("edit");
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => removeTour(tour)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : activeTab === "enquiries" ? (
          <AdminRequestList
            type="enquiries"
            items={enquiries}
            headers={headers}
            onChanged={setEnquiries}
          />
        ) : activeTab === "journeys" ? (
          <AdminRequestList
            type="journeys"
            items={journeys}
            headers={headers}
            onChanged={setJourneys}
          />
        ) : null}
      </section>
    </main>
  );
}

function AdminBookingList({ bookings, onUpdate }) {
  return (
    <div className="admin-request-list">
      {bookings.map((booking) => (
        <article className="admin-request-card" key={booking.id}>
          <div className="request-summary">
            <div>
              <span className="request-type">
                Booking #{booking.id} · {booking.booking_status}
              </span>
              <h2>{booking.tour_title}</h2>
              <p>
                {booking.customer_name} · {booking.customer_email}
              </p>
              <p>
                {booking.travel_date} · {booking.travellers} travellers
              </p>
            </div>
            <small>Payment: {booking.payment_status}</small>
          </div>
          {booking.special_requests && (
            <div className="request-details admin-booking-notes">
              <p>{booking.special_requests}</p>
            </div>
          )}
          <div className="admin-card-actions">
            <button
              onClick={() => onUpdate(booking, { booking_status: "confirmed" })}
            >
              Confirm
            </button>
            <button
              onClick={() => onUpdate(booking, { booking_status: "completed" })}
            >
              Complete
            </button>
            <button
              className="delete-button"
              onClick={() => onUpdate(booking, { booking_status: "cancelled" })}
            >
              Cancel
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

function AdminRequestList({ type, items, headers, onChanged }) {
  const isJourney = type === "journeys";
  const resource = isJourney ? "custom-journeys" : "contact-enquiries";
  const updateItem = async (item, changes) => {
    const response = await fetch(
      `${apiBaseUrl}/api/admin/${resource}/${item.id}`,
      {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      },
    );
    const body = await response.json();
    if (!response.ok)
      throw new Error(
        formatApiError(body.detail, "Unable to update request."),
      );
    onChanged((current) =>
      current.map((entry) => (entry.id === item.id ? body : entry)),
    );
  };
  const deleteItem = async (item) => {
    if (!window.confirm("Delete this request? This cannot be undone.")) return;
    const response = await fetch(
      `${apiBaseUrl}/api/admin/${resource}/${item.id}`,
      { method: "DELETE", headers },
    );
    if (!response.ok) throw new Error("Unable to delete request.");
    onChanged((current) => current.filter((entry) => entry.id !== item.id));
  };
  return items.length === 0 ? (
    <div className="admin-empty">
      <h2>No {isJourney ? "custom journeys" : "contact enquiries"} yet</h2>
      <p>
        New traveller requests will appear here as soon as they are submitted.
      </p>
    </div>
  ) : (
    <div className="admin-request-list">
      {items.map((item) => (
        <AdminRequestCard
          key={item.id}
          item={item}
          isJourney={isJourney}
          onSave={updateItem}
          onDelete={deleteItem}
        />
      ))}
    </div>
  );
}

function AdminRequestCard({ item, isJourney, onSave, onDelete }) {
  const [status, setStatus] = useState(item.status);
  const [notes, setNotes] = useState(item.admin_notes || "");
  const [quote, setQuote] = useState(item.quote || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const save = async () => {
    setSaving(true);
    setMessage("");
    try {
      await onSave(
        item,
        isJourney
          ? { status, admin_notes: notes, quote }
          : { status, admin_notes: notes },
      );
      setMessage("Saved.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <article className="admin-request-card">
      <div className="request-summary">
        <div>
          <span className="request-type">
            {isJourney ? "Custom journey" : "Contact enquiry"}
          </span>
          <h2>{item.name}</h2>
          <a href={`mailto:${item.email}`}>{item.email}</a>
          <a href={`tel:${item.phone}`}>{item.phone}</a>
        </div>
        <small>
          {new Date(item.created_at).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </small>
      </div>
      {isJourney ? (
        <div className="request-details">
          <p>
            <b>Destinations:</b> {item.destinations}
          </p>
          <p>
            <b>Timing:</b> {item.start_date || "Flexible"} · {item.duration}
          </p>
          <p>
            <b>Travellers:</b> {item.travellers} · <b>Budget:</b> {item.budget}
          </p>
          <p>
            <b>Interests:</b> {item.interests}
          </p>
        </div>
      ) : (
        <div className="request-details">
          <p>
            <b>{item.subject}</b>
          </p>
          <p>{item.message}</p>
        </div>
      )}
      <div className="request-admin-fields">
        <label>
          Status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="new">New</option>
            <option value="in_progress">In progress</option>
            <option value="quoted">Quoted</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        {isJourney && (
          <label>
            Quote
            <textarea
              rows="3"
              value={quote}
              onChange={(event) => setQuote(event.target.value)}
              placeholder="Price, itinerary or quote details..."
            />
          </label>
        )}
        <label>
          Admin notes
          <textarea
            rows="3"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Private follow-up notes..."
          />
        </label>
      </div>
      <div className="request-actions">
        <button className="primary-button" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
        <button className="delete-button" onClick={() => onDelete(item)}>
          Delete
        </button>
        {message && <span>{message}</span>}
      </div>
    </article>
  );
}

function Footer({ go }) {
  const [activePolicy, setActivePolicy] = useState(null);
  const closePolicy = useCallback(() => setActivePolicy(null), []);

  return (
    <footer className="site-footer reference-footer">
      <div className="footer-skyline" aria-hidden="true"><img src={footerCitySkyline} alt="" /></div>
      <div className="footer-reference-grid">
      <div>
        <b>About us</b>
        <button onClick={() => go("/about")}>Why choose us</button>
        <button onClick={() => go("/contact")}>Contact</button>
        <button type="button" onClick={() => setActivePolicy("terms")}>Terms &amp; Conditions</button>
        <button type="button" onClick={() => setActivePolicy("refund")}>Refund Policy</button>
        <button type="button" onClick={() => setActivePolicy("privacy")}>Privacy Policy</button>
      </div>
      <div>
        <b>Top destinations</b>
        <button onClick={() => go("/tours?city=Mumbai")}>Mumbai</button>
        <button onClick={() => go("/tours?city=Delhi")}>Delhi</button>
        <button onClick={() => go("/trips?category=South%20India")}>South India</button>
        <button onClick={() => go("/trips?category=North%20India")}>North India</button>
        <button onClick={() => go("/tours/unique")}>Festive Experiences</button>
      </div>
      <div className="footer-contact">
        <b>Contact & updates</b>
        <a href="mailto:wanderersnomad@gmail.com">wanderersnomad@gmail.com</a>
        <a href="tel:+919619952139">+91 96199 52139</a>
        <span>Dharavi, Mumbai, 400017</span>
        <div className="footer-socials">
          <a
            className="facebook"
            href="https://www.facebook.com/share/1ELaeB21ZH/?mibextid=wwXIfr"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nomad Wanderers on Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.04C6.48 2.04 2 6.52 2 12.04c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.84c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19V8.6H15.2c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.89h-2.33v6.99C18.34 21.17 22 17.03 22 12.04c0-5.52-4.48-10-10-10Z" />
            </svg>
          </a>
          <a
            className="instagram"
            href="https://www.instagram.com/nomadwanderers.co?igsi=MWI5ZDlqNm5uZWpkbg=="
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nomad Wanderers on Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm-.17 2A3.03 3.03 0 0 0 4 7.03v9.94A3.03 3.03 0 0 0 7.03 20h9.94A3.03 3.03 0 0 0 20 16.97V7.03A3.03 3.03 0 0 0 16.97 4H7.03Zm9.25 1.5a1.22 1.22 0 1 1 0 2.44 1.22 1.22 0 0 1 0-2.44ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
          </a>
          <a
            className="youtube"
            href="https://youtube.com/@nomadwanderersco?si=4RqnyLG1Cuk0x-tP"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Nomad Wanderers on YouTube"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.58 12 3.58 12 3.58s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.15 31.15 0 0 0 0 12a31.15 31.15 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12A31.15 31.15 0 0 0 24 12a31.15 31.15 0 0 0-.5-5.8ZM9.6 15.55v-7.1L15.85 12 9.6 15.55Z" />
            </svg>
          </a>
        </div>
      </div>
      </div>
      <div className="footer-bottom"><small>© 2026 Nomad Wanderers. All Rights Reserved.</small></div>
      {activePolicy && <LegalPolicyModal policy={activePolicy} onClose={closePolicy} />}
    </footer>
  );
}

export default App;
