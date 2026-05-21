import { formatDateInDMY } from "@/utils/helper"

import { getVendorProfile } from "@/lib/actions/vendor.action"

import { Icons } from "@/components/icons"

const User = async () => {
  const { vendor, error } = await getVendorProfile()

  if (error || !vendor) {
    return (
      <div className="text-center">
        <h1 className="text-red-500">
          Some error at our end!
        </h1>

        <p className="text-gray">{error}</p>
      </div>
    )
  }

  return (
    <section className="space-y-6">
      {/* BIOGRAPHY */}
      <div>
        <h1 className="mb-1 text-xl text-primary underline decoration-dotted">
          Biography
        </h1>

        <p className="text-sm text-foreground">
          {vendor?.biography || "No biography found"}
        </p>
      </div>

      {/* SKILLS */}
      <div>
        <h1 className="mb-1 text-xl text-primary underline decoration-dotted">
          Skills
        </h1>

        <div className="text-gray mt-2 flex flex-wrap gap-2">
          {vendor?.skills?.length > 0 ? (
            vendor.skills.map((skill: string, i: number) => (
              <span
                key={i}
                className="rounded-3xl bg-secondary px-4 py-2"
              >
                {skill}
              </span>
            ))
          ) : (
            <p>No skills found</p>
          )}
        </div>
      </div>

      {/* WORK HISTORY */}
      <div>
        <h1 className="mb-1 text-xl text-primary underline decoration-dotted">
          Work History
        </h1>

        {vendor.workHistory.length > 0 ? (
          vendor?.workHistory.map((work: any, i: number) => (
            <div
              key={i}
              className="mb-4 grid grid-cols-1 gap-4 rounded-lg border border-secondary p-4 md:grid-cols-2"
            >
              <div>
                <h2 className="mb-1 text-base font-semibold">
                  {work.title}
                </h2>

                <h3 className="flex items-center gap-2 lg:ml-2">
                  <Icons.RiSuitcaseLine
                    size={20}
                    className="text-white"
                  />

                  {work.company}
                </h3>
              </div>

              <p className="flex items-center gap-1">
                <Icons.Location
                  size={20}
                  className="text-white"
                />

                {work.location}
              </p>

              <p className="flex items-center gap-1">
                <Icons.Calender
                  size={20}
                  className="text-white"
                />

                {formatDateInDMY(work.from)}
              </p>

              <p className="flex items-center gap-1">
                <Icons.Calender
                  size={20}
                  className="text-white"
                />

                {work.to
                  ? formatDateInDMY(work.to)
                  : "Now"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-foreground">
            No work history found
          </p>
        )}
      </div>

      {/* LOOKING FOR */}
      <div>
        <h1 className="mb-1 text-xl text-primary underline decoration-dotted">
          Looking For
        </h1>

        {vendor.lookingFor.length > 0 ? (
          <div className="text-foreground">
            {vendor?.lookingFor.map(
              (item: any, i: number) => (
                <div key={i} className="mb-2">
                  <h2 className="mb-1 text-base">
                    {item.title}
                  </h2>

                  <h3 className="flex items-center gap-2 lg:ml-2">
                    <Icons.Location
                      size={20}
                      className="text-white"
                    />

                    {item.location}
                  </h3>
                </div>
              )
            )}
          </div>
        ) : (
          <p className="text-foreground">
            No looking-for data found
          </p>
        )}
      </div>
    </section>
  )
}

export default User