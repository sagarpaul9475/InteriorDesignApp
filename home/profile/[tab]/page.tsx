import { shotData } from "@/types"

import { getTabs } from "@/lib/actions/vendor.actions"

import ShotCard from "@/app/(designs)/designs/shot-card"

const Profile = async ({
  params,
}: {
  params: {
    tab: string
  }
}) => {
  const { shots, error } = (await getTabs(
    params.tab
  )) as {
    shots: shotData[]
    error?: string
  }

  if (!shots || shots.length === 0 || error) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="text-gray-400">
          No shots found!
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 justify-items-center gap-4 md:grid-cols-3 lg:grid-cols-4">
        {/* @ts-ignore */}
        {shots &&
          shots.map((shot: shotData) => (
            <ShotCard
              key={shot._id}
              shot={shot}
            />
          ))}
      </div>
    </>
  )
}

export default Profile