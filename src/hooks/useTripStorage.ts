import { useEffect, useState, useCallback } from 'react';
import { Itinerary, TripDay, TripState } from '../types/guide';

const STORAGE_KEY = 'mivoka_trip_v1';

const DEFAULT_STATE: TripState = {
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

function loadInitialState(): TripState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<TripState>;
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      days:
        Array.isArray(parsed.days) && parsed.days.length > 0
          ? parsed.days
          : DEFAULT_STATE.days,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useTripStorage() {
  const [state, setState] = useState<TripState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or storage restriction errors gracefully
    }
  }, [state]);

  const isFavorite = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      return state.favorites.some((f) => f.type === type && f.id === id);
    },
    [state.favorites]
  );

  const toggleFavorite = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      setState((prev) => {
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
    []
  );

  const recordHistory = useCallback(
    (type: 'city' | 'place' | 'voivodeship', id: string) => {
      setState((prev) => {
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
    []
  );

  const addToTrip = useCallback(
    (type: 'city' | 'place', id: string, dayId?: string) => {
      setState((prev) => {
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
    []
  );

  const removeFromTrip = useCallback((dayId: string, uid: string) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.id === dayId
          ? { ...d, items: d.items.filter((item) => item.uid !== uid) }
          : d
      ),
    }));
  }, []);

  const moveTripItem = useCallback(
    (dayId: string, uid: string, direction: 'up' | 'down') => {
      setState((prev) => ({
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
    []
  );

  const moveItemToDay = useCallback(
    (fromDayId: string, uid: string, toDayId: string) => {
      if (fromDayId === toDayId) return;
      setState((prev) => {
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
    []
  );

  const updateItemNote = useCallback(
    (dayId: string, uid: string, note: string) => {
      setState((prev) => ({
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
    []
  );

  const addDay = useCallback(() => {
    setState((prev) => {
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
  }, []);

  const removeDay = useCallback((dayId: string) => {
    setState((prev) => {
      if (prev.days.length <= 1) return prev;
      const remaining = prev.days
        .filter((d) => d.id !== dayId)
        .map((d, idx) => ({ ...d, dayNumber: idx + 1 }));
      return { ...prev, days: remaining };
    });
  }, []);

  const renameDay = useCallback((dayId: string, title: string) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) => (d.id === dayId ? { ...d, title } : d)),
    }));
  }, []);

  const loadItineraryIntoTrip = useCallback((itinerary: Itinerary) => {
    setState((prev) => {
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
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => ({ ...prev, history: [] }));
  }, []);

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
