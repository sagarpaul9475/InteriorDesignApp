"use server"

// import COLLECTION from "../model/collectionModel";

import { getErrorMessage } from "@/utils/helper"
import SHOT from "../model/shot.model"
import VENDOR from "../model/vendor.model"
import { connectToDB } from "../mongoose"

//-------------NEW SHOT-------------//
export const addShot = async (body: any) => {
  try {
    await connectToDB()

    const shot = new SHOT(body)

    await shot.save()

    const vendor = await VENDOR.findOne({
      _id: body.owner,
    })

    if (!shot || !vendor) {
      throw new Error("Unable to add shot!")
    }

    vendor.ownShot.push(shot._id)

    await vendor.save()

    return { shot }
  } catch (error) {
    return {
      error: getErrorMessage(error),
    }
  }
}

//-------------GET ALL SHOT-------------//
export const getShot = async (
  type: string,
  limit: number = 10
) => {
  try {
    await connectToDB()

    let where = {}

    if (type) {
      //@ts-ignore
      const types = type
        ?.split(",")
        .map((t) => new RegExp(t, "i"))

      where = {
        tags: { $in: types },
      }
    }

    const shots = await SHOT.find(where)
      .limit(limit)
      .select(
        "title category description tags images owner createdAt"
      )
      .populate(
        "owner",
        "name follower following likedShot profilePic"
      )
      .sort("-createdAt")

    if (!shots) {
      throw new Error("NO SHOT FOUND")
    }

    return { shots }
  } catch (error) {
    return {
      error: getErrorMessage(error),
    }
  }
}

//-------------GET SHOT BY ID-------------//
export const getShotById = async (id: string) => {
  try {
    await connectToDB()

    const shot = await SHOT.findById(id)
      .select(
        "title category description tags images owner createdAt"
      )
      .populate("owner", "name profilePic email")

    if (!shot) {
      throw new Error("NO SHOT FOUND")
    }

    return shot
  } catch (error) {
    return {
      error: getErrorMessage(error),
    }
  }
}