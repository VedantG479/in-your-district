import { Star, MapPinned } from "lucide-react";
import { useEffect, useState } from "react";
import PlaceCardSkeleton from "../skeleton/PlaceCardSkeleton";
import fetchPlaceData from "../google_places/fetchPlaceData";
import getPhoto from "../google_places/getPhoto";
import AddOutingModal from "./AddOutingModal";
import { useSelector } from "react-redux";

export default function PlaceCard({flyUser, selectedPlaceId}) {
    const [place, setPlace] = useState(null)
    const [showCreateOuting, setShowCreateOuting] = useState(false)
    const {isAuthenticated} = useSelector(state => state.auth)

    useEffect(() => {
        if(!selectedPlaceId)    return

        async function fetchPlace(){
            const tempPlace = await fetchPlaceData(selectedPlaceId)
            setPlace(tempPlace)
            console.log(tempPlace)
        }
        fetchPlace()
    }, [selectedPlaceId])

    return place ? (
        <div className="w-[360px] max-h-[75vh] overflow-y-auto rounded-[28px] border border-white/10 bg-[#101216]/90 p-4 backdrop-blur-xl">
            <div className="mb-4">
                <div className="flex items-start justify-between">
                    <h2 className="max-w-[260px] text-[22px] font-semibold leading-[1.1] tracking-[-0.05em] text-white">{place.name}</h2>
                    <button onClick={() => {
                        flyUser(place.lat, place.lon, true)
                    }}>
                        <MapPinned size={20} className="text-white"/>
                    </button>
                </div>

                <div className="mt-2 flex items-center gap-2">
                    <Star size={14} fill="#D9916B" stroke="#D9916B"/>
                    <span className="text-[14px] font-medium text-white">{place.rating}</span>
                    <span className="text-[13px] text-white/40">({place.userRatingCount} ratings)</span>
                </div>
            </div>

            <div className="mb-5 grid h-[240px] grid-cols-2 gap-2 overflow-hidden rounded-2xl">
                <img
                    src={getPhoto(place.photos[0].name)}
                    alt=""
                    className="h-[240px] w-full rounded-xl object-cover"/>

                <div className="grid grid-rows-2 gap-2">
                    <img
                        src={getPhoto(place.photos[1].name)}
                        alt=""
                        className="h-[116px] w-full rounded-xl object-cover"/>

                    <img
                        src={getPhoto(place.photos[2].name)}
                        alt=""
                        className="h-[116px] w-full rounded-xl object-cover"/>
                </div>
            </div>

            <div className="mb-5 flex gap-3 overflow-x-auto scrollbar-none"> {/* show public outings */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <div
                        key={i}
                        className="flex min-w-fit flex-col items-center gap-1">
                        <img
                            src={`https://i.pravatar.cc/150?img=${i + 10}`}
                            alt=""
                            className="h-12 w-12 rounded-full border border-[#D9916B]/50 object-cover"/>
                    </div>
                ))}
            </div>

            <p className="mb-5 truncate text-[13px] text-white/55">{place.formattedAddress}</p>

            {isAuthenticated && <button className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#D9916B] text-sm font-medium text-white transition hover:opacity-90"
                onClick={() => setShowCreateOuting(true)}>
                <span className="text-lg">+</span>
                Add Outing
            </button>}

            {showCreateOuting && <AddOutingModal place={place} setShowCreateOuting={setShowCreateOuting}/>}
        </div>
    ) : <PlaceCardSkeleton/>
}