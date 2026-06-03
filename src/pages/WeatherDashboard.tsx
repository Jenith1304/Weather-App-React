import { CurrentWeather } from "@/components/CustomCompoenents/CurrentWeather"
import { HourlyTemperature } from "@/components/CustomCompoenents/HourlyTemperature"
import WeatherSkeleton from "@/components/CustomCompoenents/loading-skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useGeoLocation } from "@/hooks/useGeoLocation"
import { useForecastQuery, useReverseGeocodeQuery, useWeatherQuery } from "@/hooks/useWeather"
import { AlertTriangle, AlertTriangleIcon, RefreshCw } from "lucide-react"

const WeatherDashboard = () => {
  const { coordinates, error: locationError, isLoading: locationLoading, getLocation } = useGeoLocation()

  const locationQuery = useReverseGeocodeQuery(coordinates)
  const weatherQuery = useWeatherQuery(coordinates)
  const forecastQuery = useForecastQuery(coordinates)
  const handleRefresh = () => {
    getLocation()
    if (coordinates) {
      //reload weather data using coordinates
      weatherQuery.refetch()
      forecastQuery.refetch()
      locationQuery.refetch()
    }
  }

  if (locationLoading) {
    return <WeatherSkeleton />
  }

  if (locationError) {
    return (
      <Alert className="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50 ">
        <AlertTriangleIcon />
        <AlertTitle>Location could not be determined.</AlertTitle>
        <AlertDescription className="flex">
          Please enable location services or try again later.
          <Button variant={"outline"} size="sm" onClick={handleRefresh} className="ml-4">
            Enable Location
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (!coordinates) {
    return (
      <Alert className="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50 ">
        <AlertTitle>Location could not be determined.</AlertTitle>
        <AlertDescription className="flex">
          Please enable location services or try again later.
          <Button variant={"outline"} size="sm" onClick={handleRefresh} className="ml-4">
            Enable Location
          </Button>
        </AlertDescription>
      </Alert>
    )
  }
  const locationName = locationQuery.data?.[0];

  if (weatherQuery.error || forecastQuery.error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>Failed to fetch weather data. Please try again.</p>
          <Button variant="outline" onClick={handleRefresh} className="w-fit">
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (!weatherQuery.data || !forecastQuery.data) {
    return <WeatherSkeleton />;
  }
  return (

    <div className="space-y-4">

      <div className="flex items-center justify-between">
        {/* favourite cities */}
        <h1 className="text-xl font-bold">My Location</h1>
        <Button variant={"outline"} size="icon" onClick={getLocation} disabled={weatherQuery.isFetching || forecastQuery.isFetching}><RefreshCw className={`h-4 w-4 ${weatherQuery.isFetching ? "animate-spin" : ""
          }`} /></Button>
      </div>

      <div className="grid gap-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <CurrentWeather
            data={weatherQuery.data}
            locationName={locationName}
          />
          <HourlyTemperature data={forecastQuery.data} />
        </div>

        {/* <div className="grid gap-6 md:grid-cols-2 items-start">
          <WeatherDetails data={weatherQuery.data} />
          <WeatherForecast data={forecastQuery.data} />
        </div> */}
      </div>
    </div>
  )
}

export default WeatherDashboard