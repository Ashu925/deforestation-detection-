import ee
import sys

# Initialize GEE
ee.Initialize(project='deforestation-detection-480217')

def main():
    # Example: python gee_helper.py change 20.59 78.96 2015-01-01 2015-12-31 2024-01-01 2024-12-31
    if len(sys.argv) != 8:
        print("Usage: python gee_helper.py change <lat> <lon> <start1> <end1> <start2> <end2>")
        sys.exit(1)

    _, mode, lat, lon, start1, end1, start2, end2 = sys.argv
    lat = float(lat)
    lon = float(lon)
    point = ee.Geometry.Point([lon, lat])

    # Select Sentinel-2 Harmonized collection and force homogeneous bands
    def get_collection(start, end):
        collection = (
            ee.ImageCollection("COPERNICUS/S2_HARMONIZED")
            .filterBounds(point)
            .filterDate(start, end)
            .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
            .select(["B4", "B8"])  
            .median()
        )
        return collection

    img1 = get_collection(start1, end1)
    img2 = get_collection(start2, end2)

    # Compute NDVI
    def compute_ndvi(img):
        ndvi = img.normalizedDifference(["B8", "B4"]).rename("NDVI")
        return ndvi
    ndvi1 = compute_ndvi(img1)
    ndvi2 = compute_ndvi(img2)
    ndvi_diff = ndvi2.subtract(ndvi1)
    mean_change = ndvi_diff.reduceRegion(
        reducer=ee.Reducer.mean(),
        geometry=point,
        scale=10
    ).get("NDVI").getInfo()

    # Print output for Node.js
    if mean_change < 0:
        print(f"Deforestation detected! NDVI decreased by {abs(mean_change):.4f}")
    else:
        print(f"No significant deforestation. NDVI change: {mean_change:.4f}")

if __name__ == "__main__":
    main()
