import { useEffect, useState, useCallback } from 'react';
import { CountryId, Itinerary, TripDay, TripState } from '../types/guide';

const LEGACY_STORAGE_KEY = 'mivoka_trip_v1';
const MULTI_STORAGE_KEY = 'mivoka_trips_by_country_v1';

function createEmptyTripState(): TripState {
  return {
    favorites: [],
    history: [],
    days: [
      {
        id: 'day-1',
        dayNumber: 1,
        title: 'Giorno 1',
        items: [],
      },
    ],
  };
}

function normalizeTripState(parsed: Partial<TripState> | undefined): TripState {
  const def = createEmptyTripState();
  return {
    favorites: Array.isArray(parsed?.favorites) ? parsed.favorites : [],
    history: Array.isArray(parsed?.history) ? parsed.history : [],
    days:
      Array.isArray(parsed?.days) && parsed.days.length > 0
        ? parsed.days
        : def.days,
  };
}

function loadAllTripsState(): Record<string, TripState> {
  try {
    const rawMulti = window.localStorage.getItem(MULTI_STORAGE_KEY);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti) as Record<string, Partial<TripState>>;
      const out: Record<string, TripState> = {};
      for (const [cid, st] of Object.entries(parsed)) {
        out[cid] = normalizeTripState(st);
      }
      return out;
    }

    const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawLegacy) {
      const parsedLegacy = JSON.parse(rawLegacy) as Partial<TripState>;
      return {
        polonia: normalizeTripState(parsedLegacy),
      };
    }
  } catch {
    // Ignore parse errors
  }
  return {};
}

export function useTripStorage(countryId: CountryId = 'polonia') {
  const [byCountry, setByCountry] = useState<Record<string, TripState>>(
    loadAllTripsState
  );

  const state: TripState = byCountry[countryId] || createEmptyTripState();

  useEffect(() => {
    try {
      window.localStorage.setItem(MULTI_STORAGE_KEY, JSON.stringify(byCountry));
    } catch {
      // Ignore quota or storage restriction errors gracefully
    }
  }, [byCountry]);

  const updateCountryState = useCallback(
    (updater: (prev: TripState) => TripState) => {
      setByCountry((prevMap) => {
        const current = prevMap[countryId] || createEmptyTripState();
        return {
          ...prevMap,
          [countryId]: updater(current),
        };
      });
    },
    [countryId]
  );

  const isFavorite = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      return state.favorites.some((f) => f.type === type && f.id === id);
    },
    [state.favorites]
  );

  const toggleFavorite = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      updateCountryState((prev) => {
        const exists = prev.favorites.some((f) => f.type === type && f.id === id);
        if (exists) {
          return {
            ...prev,
            favorites: prev.favorites.filter(
              (f) => !(f.type === type && f.id === id)
            ),
          };
        }
        return {
          ...prev,
          favorites: [
            { type, id, savedAt: new Date().toISOString() },
            ...prev.favorites,
          ],
        };
      });
    },
    [updateCountryState]
  );

  const recordHistory = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      updateCountryState((prev) => {
        const filtered = prev.history.filter(
          (h) => !(h.type === type && h.id === id)
        );
        return {
          ...prev,
          history: [
            { type, id, visitedAt: new Date().toISOString() },
            ...filtered,
          ].slice(0, 30),
        };
      });
    },
    [updateCountryState]
  );

  const addToTrip = useCallback(
    (type: 'city' | 'place', id: string, dayId?: string) => {
      updateCountryState((prev) => {
        const targetDayId = dayId || prev.days[0]?.id;
        const uid = `${type}-${id}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)}`;
        return {
          ...prev,
          days: prev.days.map((d) =>
            d.id === targetDayId
              ? { ...d, items: [...d.items, { uid, type, id }] }
              : d
          ),
        };
      });
    },
    [updateCountryState]
  );

  const removeFromTrip = useCallback(
    (dayId: string, uid: string) => {
      updateCountryState((prev) => ({
        ...prev,
        days: prev.days.map((d) =>
          d.id === dayId
            ? { ...d, items: d.items.filter((item) => item.uid !== uid) }
            : d
        ),
      }));
    },
    [updateCountryState]
  );

  const moveTripItem = useCallback(
    (dayId: string, uid: string, direction: 'up' | 'down') => {
      updateCountryState((prev) => ({
        ...prev,
        days: prev.days.map((d) => {
          if (d.id !== dayId) return d;
          const idx = d.items.findIndex((i) => i.uid === uid);
          if (idx === -1) return d;
          const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= d.items.length) return d;
          const next = [...d.items];
          const [moved] = next.splice(idx, 1);
          next.splice(targetIdx, 0, moved);
          return { ...d, items: next };
        }),
      }));
    },
    [updateCountryState]
  );

  const moveItemToDay = useCallback(
    (fromDayId: string, uid: string, toDayId: string) => {
      if (fromDayId === toDayId) return;
      updateCountryState((prev) => {
        let movedItem: TripDay['items'][number] | null = null;
        const without = prev.days.map((d) => {
          if (d.id !== fromDayId) return d;
          const found = d.items.find((i) => i.uid === uid);
          if (found) movedItem = found;
          return { ...d, items: d.items.filter((i) => i.uid !== uid) };
        });
        if (!movedItem) return prev;
        return {
          ...prev,
          days: without.map((d) =>
            d.id === toDayId
              ? { ...d, items: [...d.items, movedItem!] }
              : d
          ),
        };
      });
    },
    [updateCountryState]
  );

  const updateItemNote = useCallback(
    (dayId: string, uid: string, note: string) => {
      updateCountryState((prev) => ({
        ...prev,
        days: prev.days.map((d) =>
          d.id === dayId
            ? {
                ...d,
                items: d.items.map((item) =>
                  item.uid === uid ? { ...item, note } : item
                ),
              }
            : d
        ),
      }));
    },
    [updateCountryState]
  );

  const addDay = useCallback(() => {
    updateCountryState((prev) => {
      const nextNum = prev.days.length + 1;
      return {
        ...prev,
        days: [
          ...prev.days,
          {
            id: `day-${Date.now()}`,
            dayNumber: nextNum,
            title: `Giorno ${nextNum}`,
            items: [],
          },
        ],
      };
    });
  }, [updateCountryState]);

  const removeDay = useCallback(
    (dayId: string) => {
      updateCountryState((prev) => {
        if (prev.days.length <= 1) return prev;
        const remaining = prev.days
          .filter((d) => d.id !== dayId)
          .map((d, idx) => ({ ...d, dayNumber: idx + 1 }));
        return { ...prev, days: remaining };
      });
    },
    [updateCountryState]
  );

  const renameDay = useCallback(
    (dayId: string, title: string) => {
      updateCountryState((prev) => ({
        ...prev,
        days: prev.days.map((d) => (d.id === dayId ? { ...d, title } : d)),
      }));
    },
    [updateCountryState]
  );

  const loadItineraryIntoTrip = useCallback(
    (itinerary: Itinerary) => {
      updateCountryState((prev) => {
        const importedDays: TripDay[] = itinerary.stops.map((stop, idx) => ({
          id: `day-imp-${Date.now()}-${idx}`,
          dayNumber: idx + 1,
          title: `Giorno ${idx + 1} · ${stop.title.split('—')[0].trim()}`,
          items: [
            {
              uid: `city-${stop.cityId}-${idx}-${Date.now()}`,
              type: 'city',
              id: stop.cityId,
              note: `${stop.visitTime} — ${stop.description}`,
            },
            ...(stop.placeIds || []).map((pid, pIdx) => ({
              uid: `place-${pid}-${idx}-${pIdx}-${Date.now()}`,
              type: 'place' as const,
              id: pid,
            })),
          ],
        }));
        return {
          ...prev,
          days: importedDays.length > 0 ? importedDays : prev.days,
        };
      });
    },
    [updateCountryState]
  );

  const clearHistory = useCallback(() => {
    updateCountryState((prev) => ({ ...prev, history: [] }));
  }, [updateCountryState]);

  const totalTripItems = state.days.reduce(
    (sum, day) => sum + day.items.length,
    0
  );

  return {
    favorites: state.favorites,
    history: state.history,
    days: state.days,
    totalTripItems,
    isFavorite,
    toggleFavorite,
    recordHistory,
    addToTrip,
    removeFromTrip,
    moveTripItem,
    moveItemToDay,
    updateItemNote,
    addDay,
    removeDay,
    renameDay,
    loadItineraryIntoTrip,
    clearHistory,
  };
}
