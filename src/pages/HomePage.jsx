import { Plus, LocateFixed, Search } from "lucide-react";
import L from "leaflet"
import logo from '../assets/logo.png'
import Outing from "../components/Outing";
import { useCallback, useEffect, useRef, useState } from "react";
import Dropdown from "../components/Dropdown";
import SearchAi from "../components/SearchAi";
import Feed from "../components/Feed";
import { useLoaderData } from "react-router";
import SearchPlace from "../components/SearchPlace";
import { useDispatch, useSelector } from "react-redux";
import { setLocation } from "../store/locationSlice";
import PlaceCard from "../components/PlaceCard";

export default function HomePage() {
    const { followingList, outings } = useLoaderData()

    const mapRef = useRef(null)
    const leafletMapRef = useRef(null)
    const markerRef = useRef(null)

    const [user, setUser] = useState(null)
    const [selectedPlaceId, setSelectedPlaceId] = useState(null)

    const dispatch = useDispatch()
    const { locationPresent, lat, lon } = useSelector(state => state.location)

    const customIcon = L.divIcon({
        html: `<div class="w-6 h-6 rounded-full bg-[#D9916B] border-2 border-white"></div>`,
        className: "",
        iconSize: [16, 16],
    });

    useEffect(() => {
        if (!mapRef.current) return;

        leafletMapRef.current = L.map(mapRef.current, {
            zoomControl: false
        }).setView(
            [18.5204, 73.8567],
            16
        );

        L.tileLayer(
            "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png",
            {
                attribution: "&copy; Stadia Maps",
            }
        ).addTo(leafletMapRef.current);

        L.control.zoom({
            position: "bottomleft",
        }).addTo(leafletMapRef.current);

        getLocation()

        return () => {
            leafletMapRef.current.remove();
        };
    }, []);

    const flyUser = useCallback((latitude, longitude, markerRequired = false) => {
        leafletMapRef.current.flyTo(
            [latitude, longitude],
            16,
            {
                duration: 1.5
            }
        )

        if (markerRef.current) markerRef.current.remove()
        if (markerRequired) markerRef.current = L.marker([latitude, longitude], { icon: customIcon }).addTo(leafletMapRef.current);
    }, [])

    const getLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    dispatch(setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude, }))
                },
                (error) => {
                    console.error("Error code:", error.code);
                    console.error("Error message:", error.message);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0,
                }
            );
        }
    }

    return (
        <div className="relative h-screen overflow-hidden bg-[#0B0D11] font-[Inter]">
            <div className="absolute inset-0 z-0">
                <div ref={mapRef} className="h-full w-full" />
            </div>

            <div className="absolute inset-0 z-10 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-black/20 to-black/50 pointer-events-none" />
            <div className="absolute top-6 left-6 right-6 z-30 flex items-start justify-between">
                <div className="flex items-center">
                    <img
                        className="h-[100px]"
                        src={logo} />
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center gap-1">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400"
                                    alt=""
                                    className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10" />
                                <button className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#D9916B] text-white">
                                    <Plus size={11} />
                                </button>
                            </div>
                            <p className="text-[11px] font-medium text-white/60">
                                Add Outing
                            </p>
                        </div>
                        <Feed followingList={followingList} setUser={setUser} />
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-5 mr-5">
                    <SearchPlace flyUser={flyUser} setSelectedPlaceId={setSelectedPlaceId}/>
                    <Dropdown />
                </div>
            </div>

            {user && <Outing user={user} setUser={setUser} />}
            {selectedPlaceId && 
                <div className="absolute right-8 top-[110px] z-5">
                    <PlaceCard flyUser={flyUser} selectedPlaceId={selectedPlaceId}/>
                </div>
            }

            <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4">
                <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-2xl" onClick={() => {
                    if (!locationPresent) getLocation()

                    if (!locationPresent) return

                    setSelectedPlaceId(null)
                    flyUser(lat, lon)
                }}>
                    <LocateFixed size={20} className="text-white" />
                </button>
                <SearchAi />
            </div>
        </div>
    )
}