import type { Coordinates } from "@/api/types"
import { useEffect, useState } from "react"

type GeoLocation = {
    coordinates: Coordinates | null,
    error: string | null,
    isLoading: boolean
}

export const useGeoLocation = () => {
    const [locationData, setLocationData] = useState<GeoLocation>({
        coordinates: null,
        error: null,
        isLoading: true
    })

    const getLocation = () => {
        setLocationData({
            coordinates: null,
            error: null,
            isLoading: true
        })
        if (!navigator.geolocation) {
            setLocationData({
                coordinates: null,
                error: "Geolocation is not supported by this browser.",
                isLoading: false
            })
            return
        }
        navigator.geolocation.getCurrentPosition((position) => {
            setLocationData({
                coordinates: {
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                },
                error: null,
                isLoading: false
            })
        }, (error) => {
            setLocationData({
                coordinates: null,
                error: error.message,
                isLoading: false
            })
        }, {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        })
    }
    useEffect(() => {
        getLocation()
    }, [])

    return { ...locationData, getLocation }
}
