import { Search, Check, Plus, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import fetchSearchResults from "../google_places/fetchSearchResults";
import useDebounce from "../utils/useDebounce";
import fetchPlaceCoordinates from "../google_places/fetchPlaceCoordinates";
import usersDB from "../appwrite/usersDB";
import { useSelector } from "react-redux";
import followsDB from "../appwrite/followsDB";

export default function SearchBar({ flyUser, setSelectedPlaceId }) {
    const [searchInput, setSearchInput] = useState('')
    const debouncedSearchInput = useDebounce(searchInput)
    const [searchResults, setSearchResults] = useState([])
    const [searchingUser, setSearchingUser] = useState(false)
    const {isAuthenticated, userId} = useSelector(state => state.auth)

    useEffect(() => {
        async function search() {
            if (!debouncedSearchInput || debouncedSearchInput.length <= 3) {
                setSearchResults([])
                setSearchingUser(false)
                return
            }

            let results = []
            if(isAuthenticated && debouncedSearchInput.startsWith('@')){
                results = await usersDB.searchUser(debouncedSearchInput.substring(1), userId)
                results = results.rows

                await Promise.all(
                    results.map(async (result) => {
                        const isFollowing = await followsDB.checkUserFollows(userId, result.$id);
                        result.isFollowing = isFollowing.total > 0;
                    })
                );
                
                setSearchingUser(true)
                setSearchResults(results)
            }
            else{
                results = await fetchSearchResults(debouncedSearchInput)
                setSearchingUser(false)
                console.log(results)
                setSearchResults(results)
            }
        }
        search()
    }, [debouncedSearchInput]);

    const locatePlace = async (placeId) => {
        const {lat, lon} = await fetchPlaceCoordinates(placeId)
        setSelectedPlaceId(placeId)
        flyUser(lat, lon, true)
    }

    const followUser = async (followId) => {
        await followsDB.followUser(userId, followId)
        setSearchResults(searchResults.map(user => 
            user.$id === followId ? { ...user, isFollowing: true } : user
        ))
    }

    const unfollowUser = async (unfollowId) => {
        await followsDB.unFollowUser(userId, unfollowId)
        setSearchResults(searchResults.map(user => 
            user.$id === unfollowId ? { ...user, isFollowing: false } : user
        ))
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
                    {!searchingUser && searchResults.map((searchResult) => {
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
                    {searchingUser && searchResults.map((user) => {
                        return (<button 
                            key={user.$id}
                            className="flex w-full items-center justify-between px-4 py-4 text-left transition-all duration-200 hover:bg-white/[0.05]">
                            <div className="flex min-w-0 items-center gap-3">
                                <img
                                    src={`https://i.pravatar.cc/150?img=1`}
                                    alt=""
                                    className="h-11 w-11 rounded-full object-cover border border-white/10"/>
                                <div className="min-w-0">
                                    <h3 className="truncate text-[14px] font-medium tracking-[-0.03em] text-white">{user.username}</h3>
                                    <p className="truncate text-[12px] text-white/45">@{user.username}</p>
                                </div>
                            </div>

                            {user.isFollowing ? (
                                <button className="flex items-center gap-1 rounded-full border border-[#D9916B]/40 bg-[#D9916B]/10 px-3 py-1.5 text-[12px] font-medium text-[#D9916B] transition hover:bg-[#D9916B]/15"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        unfollowUser(user.$id);
                                    }}>
                                    ✓ Following
                                </button>
                            ) : (
                                <button className="flex items-center gap-1 rounded-full bg-[#D9916B] px-3 py-1.5 text-[12px] font-medium text-white transition hover:opacity-90"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        followUser(user.$id);
                                    }}>
                                    + Follow
                                </button>
                            )}
                        </button>)
                    })}
                </div>
            )}
        </div>
    )
}