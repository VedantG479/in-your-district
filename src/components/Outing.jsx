import { Heart, Bookmark, Pause, X } from "lucide-react";
import profile from '../assets/profile.png'
import getTime from "../utils/getTime";

export default function Outing({ outing, setOuting }) {
	// {
	// 	"images": [
	// 		"https://res.cloudinary.com/vedant-cloudinary/image/upload/v1782304887/iqyqsgn91aqlj1ofyz2l.png",
	// 		"https://res.cloudinary.com/vedant-cloudinary/image/upload/v1782304888/ndvrpsuefqopqepgnh1o.png"
	// 	],
	// 	"likeCount": 0,
	// 	"creatorId": "6a0ebf84000720ffcb59",
	// 	"coordinates": [
	// 		18.5291241,
	// 		73.8437046
	// 	],
	// 	"$id": "6a3bd0790011d0398ad7",
	// 	"$sequence": "1",
	// 	"$createdAt": "2026-06-24T12:41:29.421+00:00",
	// 	"$updatedAt": "2026-06-24T12:41:29.421+00:00",
	// 	"$permissions": [
	// 		"read(\"user:6a0ebf84000720ffcb59\")",
	// 		"update(\"user:6a0ebf84000720ffcb59\")",
	// 		"delete(\"user:6a0ebf84000720ffcb59\")"
	// 	],
	// 	"$databaseId": "6a0cafa7003daba08429",
	// 	"$tableId": "posts",
	// 	"creator": {
	// 		"username": "abc",
	// 		"email": "abc@abc.com",
	// 		"phone": 9876556789,
	// 		"public": true,
	// 		"$sequence": "3",
	// 		"$id": "6a0ebf84000720ffcb59",
	// 		"$createdAt": "2026-05-21T08:17:09.497+00:00",
	// 		"$updatedAt": "2026-05-21T08:17:09.497+00:00",
	// 		"$permissions": [
	// 			"read(\"user:6a0ebf84000720ffcb59\")",
	// 			"update(\"user:6a0ebf84000720ffcb59\")",
	// 			"delete(\"user:6a0ebf84000720ffcb59\")"
	// 		],
	// 		"$databaseId": "6a0cafa7003daba08429",
	// 		"$tableId": "users"
	// 	}
	// }
	return (
		<div className="absolute left-14 top-[145px] z-20 h-[660px] w-[330px] overflow-hidden rounded-[24px] border border-white/10 bg-black shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
			<img
				src={outing.images[0]}
				alt=""
				className="absolute inset-0 h-full w-full object-cover" />
			<div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/80" />

			<div className="absolute left-0 top-0 z-20 w-full px-4 pt-4">
				{/* STORY BARS */}
				<div className="mb-3 flex gap-1">
					<div className="h-[2px] flex-1 rounded-full bg-white" />
					<div className="h-[2px] flex-1 rounded-full bg-white/25" />
					<div className="h-[2px] flex-1 rounded-full bg-white/25" />
				</div>

				<div className="flex items-start justify-between">
					<div className="flex items-center gap-2.5">
						<img
							src={profile}
							alt=""
							className="h-9 w-9 rounded-full border border-white/20 object-cover" />

						<div>
							<div className="flex items-center gap-1.5">
								<h3 className="text-[14px] font-semibold tracking-[-0.03em] text-white">
									{outing.creator.username}
								</h3>
								<span className="text-[11px] text-white/50">
									{getTime(outing.$createdAt)}
								</span>
							</div>
							<button className="text-[11px] text-white/60">
								Go to Location
							</button>
						</div>
					</div>

					<div className="flex items-center gap-3 pt-1">
						<button>
							<Pause size={16} className="text-white/80" />
						</button>

						<button onClick={() => setOuting(null)}>
							<X size={18} className="text-white/80" />
						</button>
					</div>
				</div>
			</div>

			<div className="absolute bottom-0 left-0 z-20 w-full px-4 pb-5">
				<div className="flex items-end gap-3">
					<button className="mb-1 shrink-0">
						<Heart size={19} className="text-white" />
					</button>

					<button className="mb-1 shrink-0">
						<Bookmark size={18} className="text-white" />
					</button>
				</div>
			</div>
		</div>
	);
}