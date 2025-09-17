export default function SavedPage() {
	return (
		<div className="flex flex-col items-center gap-5 w-full h-full">
			<div className="flex justify-between items-center gap-2 w-full h-10">
				<p className="text-xs leading-4 text-gray-500 truncate">Only you can see what you've saved</p>
				<button className="text-blue-600 truncate underline font-medium text-sm leading-5">
					+ New collection
				</button>
			</div>
			<div className="grid grid-cols-3 gap-3 w-full">
				{[...Array(10)].map((_, idx) => (
					<div
						key={idx}
						className="w-full aspect-square rounded-lg bg-gray-200"
						style={{
							backgroundImage: `url(/placeholder-${idx}.jpg)`,
							backgroundSize: 'cover',
							backgroundPosition: 'center',
						}}
					></div>
				))}
			</div>

		</div>
	)
}