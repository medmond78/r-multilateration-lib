# r-multilateration-lib

## Overview
The `r-multilateration-lib` is a set of R scripts designed for multilateration calculations. It provides functions to determine the position of a point based on distances from known reference points.

## Interactive Web App

Open `index.html` in a browser. No server, build step or R install is needed.

- **Move sensors:** drag a sensor on the plot, or type its x and y in the table.
- **Change a distance:** drag the yellow square on a sensor's dashed circle, or type the distance. The square starts on the side of the circle opposite the estimate and slides along it to stay inside the axes.
- **Add or remove sensors:** use **+ Add** and the remove button on each row.
- **Axes:** edit x min, x max, y min and y max directly. Dragged sensors stay inside the range. Unequal ranges are supported and the circles stay correctly scaled.
- **Estimate:** the blue X is the least-squares position, recomputed on every change. The RMS residual shows how well the distances agree. A large residual means the circles do not meet at one point.

The page also has a short plain-language explainer at the top of the side panel. It uses the Clerestory design tokens (`../clerestory-theme/tokens.json`), copied in by hand rather than read at runtime.

`multilateration.js` is a JavaScript port of `multilaterate()` so the page runs without R. It uses a Nelder-Mead search from the anchor centroid, so results agree with R's `optim` to about 1e-3, not exactly. Run `node test.js` to check it against the `example.R` result (3.6466, 4.9418) and against a point recovered from exact distances.

## Usage Example

See `example.R` for a demonstration:

```r
# Source the core multilateration code
source("R/multilateration.R")
source("R/utils.R")

# Define reference points (anchors) and measured distances
anchors <- data.frame(
  x = c(0, 0, 10, 10),
  y = c(0, 10, 0, 10)
)
distances <- c(6, 6.151, 8, 8)

# Estimate the unknown location
result <- multilaterate(distances, as.matrix(anchors))
print(result)

# Visualize anchors and estimated location
plot(anchors$x, anchors$y, col="red", pch=19, xlim=c(-2, 12), ylim=c(-2, 12), xlab="X", ylab="Y", main="Multilateration Example")
points(result[1], result[2], col="blue", pch=19)
legend("topright", legend=c("Anchors", "Estimated Location"), col=c("red", "blue"), pch=19)
```

## File Structure

- `R/multilateration.R` – Main multilateration function
- `R/utils.R` – Utility functions for distance and validation
- `example.R` – Example usage and visualization
- `index.html` – Interactive web app
- `multilateration.js` – JavaScript port of the solver, used by the web app
- `test.js` – Checks the JavaScript solver against the R result (`node test.js`)

## How It Works

1. Define anchor/reference points and measured distances.
2. Call `multilaterate()` with your data.
3. Visualize results using base R plotting, or open `index.html` to explore interactively.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License - see the LICENSE file for