import { ISidebarItem } from "@/types/share";

export const Sidebar_Menu = [
    {
        imgURL : "/assets/house.svg",
        route : "/",
        label : "Home"
    },
    {
        imgURL : "/assets/search.svg",
        route : "/Explore",
        label : "Explore"
    },

    {
        imgURL : "/assets/heart.svg",
        route : "/Trips",
        label : "Trips"
    },
    {
        imgURL : "/assets/user-round.svg",
        route : "/Profile",
        label : "Profile"
    },
] as ISidebarItem [];