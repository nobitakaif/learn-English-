import jwt from "@elysia/jwt";
import { prisma } from "@repo/db";
import Elysia, { status, t } from "elysia";


export const roadmap = new Elysia({ prefix: "/roadmap" })
    .use(jwt({
        name: "jwt",
        secret: process.env.JWT_SECRET!
    }))
    .derive(async ({ cookie: { auth }, jwt }) => {

        if (!auth.value) {
            console.log("cookie : -> ", auth.value)
            return status(401, {
                msg: "token is not present!"
            })
        }

        const token = auth.value
        try {
            const decodedToken = await jwt.verify(token as string)

            if (!decodedToken) {
                return status(401, {
                    msg: "invalid Token token!"
                })
            }
            console.log("userid -> ", decodedToken.userId)
            return {
                id: decodedToken.userId
            }
        } catch (e) {
            return {
                msg: "something went wrong"
            }
        }

    })
    .get("/", {
        query: t.Object({
            roadmap: t.Union([
                t.Literal("beginner"),
                t.Literal("medium"),
                t.Literal("advance")
            ])
        }),
        response: {
            200: t.Object({
                roadmapId: t.Any()
            }),
            400: t.Object({
                msg: t.String()
            })
        }
    }, async ({ query }) => {
        const res = await prisma.preDefinedRoadmap.findFirst()

        if (!res) {
            return status(400, {
                msg: "something went wrong"
            })
        }

        return status(200, {
            roadmapId: res[query.roadmap]
        })
    })