import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import fetchSearchResults from "../google_places/fetchSearchResults";
import useDebounce from "../utils/useDebounce";
import fetchPlaceCoordinates from "../google_places/fetchPlaceCoordinates";

export default function SearchPlace({ flyUser, setSelectedPlaceId }) {
    const [searchInput, setSearchInput] = useState('')
    const debouncedSearchInput = useDebounce(searchInput)
    const [searchResults, setSearchResults] = useState([])

    useEffect(() => {
        async function search() {
            if (!debouncedSearchInput || debouncedSearchInput.length <= 3) {
                setSearchResults([])
                return
            }
            const results = await fetchSearchResults(debouncedSearchInput)
            setSearchResults(results)
            console.log(results)
        }
        search()
    }, [debouncedSearchInput]);

    const locatePlace = async (placeId) => {
        const {lat, lon} = await fetchPlaceCoordinates(placeId)
        setSelectedPlaceId(placeId)
        flyUser(lat, lon, true)
    }

    return (
        <div className="group relative flex items-center">
            <div className="overflow-hidden w-0 opacity-0 transition-all duration-300 ease-out group-hover:w-[420px] group-hover:opacity-100 -mr-5">
                <input
                    type="text"
                    placeholder="Search places..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className={`h-11 w-[420px] ${searchResults.length > 0 ? 'rounded-tl-3xl' : 'rounded-l-full'} border border-white/10 bg-[rgba(18,18,22,0.78)] px-5 text-sm text-white backdrop-blur-xl outline-none placeholder:text-white/35`}/>
            </div>

            <button className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl">
                <Search size={18} className="text-white" />
            </button>

            {searchResults.length > 0 && (
                <div
                    className="absolute right-11 top-full z-50 w-[431px] overflow-hidden rounded-b-3xl border border-white/10 bg-[rgba(18,18,22,0.92)] shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl opacity-0 invisible transition-all duration-300 group-hover:visible group-hover:opacity-100 -mr-8">
                    {searchResults.map((searchResult) => {
                        const { placePrediction } = searchResult;
                        return (
                            <button
                                key={placePrediction.placeId}
                                className="flex w-full items-start gap-4 px-4 py-4 text-left transition-all duration-200 hover:bg-white/[0.05]"
                                onClick={() => {
                                    setSelectedPlaceId(null)
                                    locatePlace(placePrediction.placeId)
                                    setSearchInput('') 
                                }}>
                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate text-[14px] font-medium tracking-[-0.03em] text-white">
                                        {placePrediction.structuredFormat.mainText.text}
                                    </h3>
                                    <p className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-white/50">
                                        {placePrediction.structuredFormat.secondaryText.text}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    )
}