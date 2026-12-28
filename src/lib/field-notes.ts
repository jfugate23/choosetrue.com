// Short notes from real jobs, shown on the inner page each one belongs to.
// Rules: say only what was confirmed. Name a town or borough, never a
// customer. No airport terminal. No claim of a fix that was not stated.
export interface FieldNote {
  title: string;
  place?: string;
  text: string;
  photos: { src: string; alt: string; caption: string }[];
}

const J = '/images/jobs';

export const FIELD_NOTES: Record<string, FieldNote[]> = {
  'exhaust-fan': [
    {
      title: 'Pizza oven exhaust',
      place: 'Hell’s Kitchen, Manhattan',
      text: 'The ductwork was damaged at the exhaust fan, and we repaired it there. On the same call we found the fan drive overheating because its cooling fan filter was dirty.',
      photos: [
        { src: `${J}/hells-kitchen-fan-drive.jpg`, alt: 'Fuji Electric variable frequency drive for a pizza oven exhaust fan in Hell’s Kitchen', caption: 'The exhaust fan drive.' },
        { src: `${J}/hells-kitchen-oven-burner-controller.jpg`, alt: 'Brick oven burner controller reading 627 degrees at a Hell’s Kitchen pizza shop', caption: 'The oven’s burner controller.' },
      ],
    },
    {
      title: 'Rooftop exhaust fan',
      place: 'Harlem, Manhattan',
      text: 'Belt replacement.',
      photos: [{ src: '/images/rooftop-exhaust-fan-city.jpg', alt: 'Weathered utility set exhaust fan on a Harlem rooftop', caption: 'The fan on the roof.' }],
    },
    {
      title: 'Exhaust blower at a Thai restaurant',
      place: 'Lower East Side, Manhattan',
      text: 'Belt replacement.',
      photos: [{ src: `${J}/lower-east-side-delhi-exhaust-blower-plate.jpg`, alt: 'Delhi Blowers nameplate on a restaurant exhaust blower on the Lower East Side', caption: 'Blower nameplate.' }],
    },
    {
      title: 'Exhaust fan at a bistro',
      place: 'Harlem, Manhattan',
      text: 'Belt replacement.',
      photos: [{ src: `${J}/harlem-greenheck-exhaust-fan-plate.jpg`, alt: 'Greenheck nameplate on a restaurant exhaust fan in Harlem', caption: 'Fan nameplate.' }],
    },
  ],
  'air-balancing': [
    {
      title: 'Makeup air unit air balance',
      place: 'Jersey City, NJ',
      text: 'Fan speed measured at the sheave as part of an air balance.',
      photos: [{ src: '/images/fan-speed-tachometer-reading.jpg', alt: 'Laser tachometer reading 1,267 RPM on a makeup air unit fan sheave in Jersey City', caption: '1,267 RPM at the sheave.' }],
    },
  ],
  'makeup-air': [
    {
      title: 'CaptiveAire makeup air unit with DX cooling',
      text: 'A rooftop makeup air unit with direct-expansion cooling, the kind of unit this page covers.',
      photos: [{ src: `${J}/captiveaire-makeup-air-unit-dx.jpg`, alt: 'CaptiveAire rooftop makeup air unit with DX cooling and exhaust fans behind it', caption: 'Makeup air unit with condensing units on top.' }],
    },
  ],
  'pollution-control': [
    {
      title: 'Pollution control units',
      text: 'Two pollution control units from past jobs.',
      photos: [
        { src: `${J}/pollution-control-unit-indoor.jpg`, alt: 'CaptiveAire pollution control unit installed indoors', caption: 'Indoor pollution control unit.' },
        { src: `${J}/pollution-control-unit-ducted.jpg`, alt: 'Stainless pollution control unit with copper piping connected to exhaust ductwork', caption: 'Pollution control unit in the exhaust duct run.' },
      ],
    },
  ],
  startup: [
    {
      title: 'Hood startup',
      text: 'A new hood ready for startup, with the protective film still on.',
      photos: [{ src: `${J}/hood-ready-for-startup.jpg`, alt: 'New commercial kitchen hood with protective film still on before startup', caption: 'Before startup.' }],
    },
  ],
  gaylord: [
    {
      title: 'Hood interior',
      place: 'JFK Airport, Queens',
      text: 'Inside one of the hoods on the JFK project: the high-voltage cell, wiring compartment, and damper actuator.',
      photos: [{ src: `${J}/jfk-hood-interior.jpg`, alt: 'Interior of a commercial kitchen hood at JFK Airport showing the high-voltage cell and damper actuator', caption: 'Hood interior during the project.' }],
    },
  ],
  lainox: [
    {
      title: 'Lainox Naboo startup',
      place: 'A test kitchen',
      text: 'Startup of a Lainox Naboo combi oven.',
      photos: [
        { src: `${J}/lainox-naboo-test-kitchen-front.jpg`, alt: 'Lainox Naboo 5.0 combi oven at a test kitchen', caption: 'The oven in place.' },
        { src: `${J}/lainox-naboo-side-panel-open.jpg`, alt: 'Lainox Naboo combi oven with the side panel removed during startup', caption: 'Side panel off.' },
        { src: `${J}/lainox-naboo-control-compartment.jpg`, alt: 'Open control compartment of a Lainox Naboo combi oven', caption: 'Control compartment.' },
      ],
    },
    {
      title: 'Lainox combi oven repair',
      place: 'Queens',
      text: 'The oven had a gas error. We purged the gas lines and it ran.',
      photos: [{ src: `${J}/lainox-combi-oven-queens.jpg`, alt: 'Lainox roll-in combi oven in Queens', caption: 'The oven.' }],
    },
  ],
  cuppone: [
    {
      title: 'Cuppone Donatello, triple deck',
      place: 'New York City',
      text: 'A control board had heat damage. We replaced it, and the oven is back up and running.',
      photos: [
        { src: `${J}/cuppone-donatello-triple-deck-nyc.jpg`, alt: 'Triple-deck Cuppone Donatello electric pizza oven in a New York City kitchen', caption: 'The triple-deck Donatello.' },
        { src: `${J}/cuppone-donatello-old-control-board.jpg`, alt: 'Heat-damaged control board removed from a Cuppone Donatello oven', caption: 'The old control board.' },
        { src: `${J}/cuppone-donatello-new-control-board.jpg`, alt: 'New control board installed in a Cuppone Donatello oven', caption: 'The new board installed.' },
        { src: `${J}/cuppone-donatello-controls-on.jpg`, alt: 'Cuppone Donatello control panel lit with top and bottom heat set to MAX', caption: 'Controls back on.' },
      ],
    },
    {
      title: 'Cuppone Michelangelo',
      place: 'Union County, NJ',
      text: 'The power plug was damaged. We replaced it.',
      photos: [
        { src: `${J}/cuppone-michelangelo-control-panel.jpg`, alt: 'Cuppone Michelangelo pizza oven control panel in Union County', caption: 'The oven’s control panel.' },
        { src: `${J}/cuppone-michelangelo-damaged-plug.jpg`, alt: 'Damaged twist-lock power plug removed from a Cuppone Michelangelo oven', caption: 'The damaged plug.' },
      ],
    },
    {
      title: 'Cuppone Alpha',
      text: 'The oven showed an inverter communication error. The cause was a blown fuse.',
      photos: [{ src: `${J}/cuppone-alpha-inverter-error.jpg`, alt: 'Inverter communication error alarm on a Cuppone Alpha oven screen', caption: 'The alarm on screen.' }],
    },
  ],
  'cooking-equipment': [
    {
      title: 'TurboChef CiBO+ oven',
      place: 'Chelsea Market, Manhattan',
      text: 'An authorized service tech had been out and could not fix the oven. We found a shorted door switch and a bad heater driver board. We replaced both, and the oven is back up and running.',
      photos: [
        { src: `${J}/turbochef-cibo-plus-oven-chelsea.jpg`, alt: 'TurboChef CiBO+ rapid cook oven at Chelsea Market in Manhattan', caption: 'The oven.' },
        { src: `${J}/turbochef-cibo-plus-element-test-failing.jpg`, alt: 'Element test screen on a TurboChef CiBO+ oven with all three heating elements failing', caption: 'The element test failing.' },
        { src: `${J}/turbochef-cibo-plus-top-cover-off.jpg`, alt: 'TurboChef CiBO+ oven with the top cover off, showing the fan motor, magnetron and capacitor', caption: 'Top cover off.' },
        { src: `${J}/turbochef-cibo-plus-driver-boards-in-oven.jpg`, alt: 'Heater driver boards on the main control board inside a TurboChef CiBO+ oven', caption: 'The heater driver boards in the oven.' },
        { src: `${J}/turbochef-cibo-plus-driver-boards-close-up.jpg`, alt: 'Close view of the three driver boards and heat sinks on a TurboChef CiBO+ control board', caption: 'The driver boards, close up.' },
        { src: `${J}/turbochef-cibo-plus-ready-screen.jpg`, alt: 'TurboChef CiBO+ screen showing READY at 500 degrees after the repair', caption: 'Back up to temperature.' },
      ],
    },
    {
      title: 'Marsal deck oven',
      place: 'Crown Heights, Brooklyn',
      text: 'The oven needed a new thermocouple.',
      photos: [{ src: `${J}/marsal-deck-oven-crown-heights.jpg`, alt: 'Marsal brick-lined deck oven in Crown Heights, Brooklyn', caption: 'The oven.' }],
    },
    {
      title: 'Oven with a bad thermostat',
      place: 'Bergen County, NJ',
      text: 'The oven had a bad thermostat.',
      photos: [{ src: `${J}/oven-burner-flame-bergen-county.jpg`, alt: 'Gas burner lit inside a commercial oven in Bergen County', caption: 'Burner lit.' }],
    },
    {
      title: 'Alto-Shaam oven door handle',
      place: 'Newark Airport',
      text: 'The oven needed a door handle.',
      photos: [{ src: `${J}/alto-shaam-door-handle-latch-newark-airport.jpg`, alt: 'Door handle latch mechanism from an Alto-Shaam oven at Newark Airport', caption: 'The handle’s latch mechanism.' }],
    },
    {
      title: 'Convection oven door switch',
      text: 'The oven needed a door switch.',
      photos: [],
    },
  ],
  hvac: [
    {
      title: 'Rooftop unit preventive maintenance',
      place: 'Cranford, NJ',
      text: 'Condenser coil cleaning during a PM visit.',
      photos: [{ src: `${J}/condenser-coil-cleaning-cranford.jpg`, alt: 'Foaming cleaner on a rooftop unit condenser coil during preventive maintenance in Cranford', caption: 'Coil cleaner working.' }],
    },
  ],
};
