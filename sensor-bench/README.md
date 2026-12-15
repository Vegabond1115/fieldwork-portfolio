# Sensor Bench

Open index.html and change the sensor resistance, load or ADC resolution. The curve shows the full resistance sweep and the highlighted point shows the current selection.

The modeled circuit is a 3.3 V supply, a resistive sensor on the high side and a grounded load resistor. The ADC samples their junction with a 3.3 V reference. Output voltage equals supply times load divided by total resistance. The ideal ADC rounds to the nearest code. Local sensitivity is the derivative of voltage with respect to sensor resistance.

At 10 kΩ for both resistors, output is 1.650 V and the 12-bit code is 2048. Loading, component tolerance and ADC noise are outside the ideal model.
