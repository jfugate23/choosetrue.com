export type GrowthService = {
  slug: string;
  seoTitle: string;
  description: string;
  title: string;
  intro: string;
  availability: string;
  requestType: string;
  equipment: string[];
  symptoms: string[];
  sections: { title: string; text: string }[];
  related: { href: string; label: string }[];
  faqs: { question: string; answer: string }[];
};

// Reviewed service pages enter the sitemap. Every request is reviewed by
// equipment, scope, service location, and schedule before dispatch.
export const GROWTH_SERVICES: Record<string, GrowthService> = {
  'commercial-kitchen-maintenance': {
    slug: 'commercial-kitchen-maintenance',
    seoTitle: 'Restaurant Kitchen Preventive Maintenance | NYC & NJ',
    description: 'Commercial kitchen preventive maintenance in Manhattan, Brooklyn, Queens, and New Jersey. Plan oven, ventilation, and equipment maintenance with TCS.',
    title: 'Commercial kitchen preventive maintenance in NYC',
    intro: 'Plan equipment service before the next busy shift. True Commercial Service reviews preventive-maintenance requests for restaurants, bakeries, nonprofit kitchens, and commercial facilities, with a focus on Manhattan, Brooklyn, and Queens.',
    availability: 'Start with your equipment list and service address. TCS confirms the equipment covered, maintenance tasks, access window, visit frequency, and pricing before scheduling. Additional repairs and parts are reviewed separately for approval.',
    requestType: 'kitchen-maintenance',
    equipment: ['Commercial convection, combi, pizza, and conveyor ovens', 'Ranges, griddles, fryers, and heated holding equipment, subject to model review', 'Kitchen exhaust fans, motors, belts, and accessible drive components', 'Makeup air units, filters, and ventilation controls', 'Related commercial HVAC maintenance, with scope confirmed individually'],
    symptoms: ['Build an equipment inventory and establish a maintenance baseline', 'Plan oven maintenance around kitchen operating hours', 'Review recurring fan, belt, filter, or controls complaints', 'Document observed wear and recommended follow-up work', 'Coordinate planned visits across supported kitchen equipment'],
    sections: [
      { title: 'Build the plan around your equipment', text: 'Send the manufacturer, model, serial number, and location of each unit, together with any existing service records. Tell us which equipment is critical to daily service and which units have recurring problems. TCS uses that information to define a practical maintenance scope. Equipment inclusion is confirmed individually rather than assuming every appliance needs the same service.' },
      { title: 'Agree on the work before the visit', text: 'Depending on the equipment and agreed scope, a visit can include accessible condition checks, model-appropriate equipment cleaning, fan and drive-component inspection, filter service, controls observations, and operating checks. The written scope identifies what is included and the access or shutdown time required. Hood and duct cleaning and fire-suppression service are separate specialist services.' },
      { title: 'Set a schedule that fits the kitchen', text: 'Visit frequency depends on the manufacturer requirements, operating hours, equipment condition, environment, and service history. A busy restaurant and a kitchen used only a few days a week may need different plans. Share the best access window, building requirements, roof-access arrangements, and when equipment can be released for maintenance. The schedule is confirmed with the scope.' },
      { title: 'Separate maintenance findings from repair approval', text: 'A maintenance visit can reveal worn components or an existing operating problem. Findings and recommended follow-up work should be reviewed before additional parts or repairs are approved. Tell us about known faults when requesting the visit so diagnosis can be included in the agreed assignment. Preventive maintenance supports equipment care but cannot guarantee that breakdowns will never occur.' },
      { title: 'Plan exhaust and makeup air maintenance together', text: 'List each hood, its exhaust fan and the makeup air unit that serves the line. Include any recurring belt noise, cold drafts or drive alarms. A proposed visit can cover belt condition, filters, motor readings and control response. Flag grease cleaning and fire suppression work separately for the appropriate providers.' },
      { title: 'Compare fan readings across visits', text: 'For a variable-speed fan, ask for motor current and drive frequency recorded together under comparable kitchen loads. A reading taken during prep can differ from one at dinner. Keep the fan ID, operating condition and any follow-up recommendation with each location’s service history.' },
      { title: 'Oven maintenance backed by completed work', text: 'At a nonprofit kitchen on Manhattan’s Upper West Side, TCS performed preventive maintenance and repairs on a Garland convection oven following an internal oven fire. The work included grease cleaning and replacement of the damaged blower wheel and motor, and the oven was returned to operation. The linked project includes field photos. It illustrates an actual assignment, not a standard task list for every maintenance visit.' },
      { title: 'NYC kitchens and New Jersey facilities', text: 'Manhattan, Brooklyn, and Queens are the primary focus for new kitchen maintenance inquiries. TCS also reviews requests elsewhere in NYC and New Jersey, with travel, access, equipment, and scheduling confirmed before acceptance. Restaurants, bakeries, churches, nonprofit kitchens, and other commercial facilities can send a single-unit or multi-unit equipment list for review.' },
    ],
    related: [
      { href: '/services/cooking-equipment#garland-upper-west-side', label: 'Upper West Side Garland oven maintenance and repair project' },
      { href: '/services/cooking-equipment', label: 'Commercial oven and cooking equipment repair' },
      { href: '/services/exhaust-fan-repair', label: 'Kitchen exhaust fan repair' },
      { href: '/services/makeup-air-unit-repair', label: 'Makeup air unit service' },
      { href: '/services/hvac', label: 'Commercial HVAC and filter maintenance' },
      { href: '/blog/kitchen-ventilation-commissioning-maintenance-handoff', label: 'Ventilation records to keep after startup' },
    ],
    faqs: [
      { question: 'Can I request maintenance for one commercial oven?', answer: 'Yes. Send the oven model, serial number, service address, operating hours, and any current symptoms. TCS confirms the maintenance scope and scheduling before accepting the visit.' },
      { question: 'Do you offer restaurant equipment maintenance in Manhattan, Brooklyn, and Queens?', answer: 'Yes. These boroughs are the primary focus for new kitchen maintenance requests. Equipment, access, scope, and scheduling are confirmed individually before a visit is booked.' },
      { question: 'How often should commercial kitchen equipment be maintained?', answer: 'There is no single interval for every kitchen. The schedule should reflect the manufacturer requirements, operating hours, equipment condition, environment, and previous service findings. TCS reviews these factors when preparing the scope.' },
      { question: 'Are replacement parts and repairs included automatically?', answer: 'The agreed maintenance scope states what is included. Additional repair work and replacement parts are reviewed separately for approval. Describe known equipment faults when requesting maintenance so diagnostic work can be considered in advance.' },
      { question: 'Can nonprofit and community kitchens request service?', answer: 'Yes. Nonprofit, church, and community kitchens can send commercial equipment details for review. Scope, rates, and scheduling are confirmed for the assignment.' },
    ],
  },
  'cooking-equipment': {
    slug: 'cooking-equipment',
    seoTitle: 'Cooking Equipment Repair | NYC & NJ',
    description: 'Commercial oven, fryer, range, and griddle repair requests in NYC and New Jersey. Send TCS the model, symptoms, and location to confirm service.',
    title: 'Commercial cooking equipment repair in NYC and New Jersey',
    intro: 'An oven that stops heating or a fryer that will not stay on can interrupt the whole line. TCS reviews commercial cooking-equipment repair requests directly, with the model, symptoms, parts needs, and service location confirmed before dispatch.',
    availability: 'Direct service requests are welcome. Acceptance depends on the equipment, repair scope, parts support, schedule, and location. Manufacturer warranty authorization is confirmed separately for each assignment.',
    requestType: 'cooking-repair',
    equipment: ['Combi and convection ovens', 'Pizza and conveyor ovens', 'Commercial ranges and griddles', 'Fryers and charbroilers', 'Steamers and heated holding equipment'],
    symptoms: ['Oven does not heat or recover between loads', 'Uneven cooking or inconsistent temperature', 'Fault code or interrupted cooking cycle', 'Fan, conveyor, or rotating-deck problem', 'Steam or cleaning cycle does not complete'],
    sections: [
      { title: 'Start with the operating complaint', text: 'Tell us what changed, when it happens, and which cooking modes still work. A unit that heats in one mode but not another needs a different investigation from a unit with no power. Photos of the data plate and display help identify the equipment before a visit. Keep the original fault information rather than repeatedly resetting the oven.' },
      { title: 'Commercial convection oven fan and heating problems', text: 'A convection oven with a fan that will not start, unusual blower noise, or uneven cooking needs a model-specific assessment. Tell us whether the fan runs in each operating mode, whether the oven heats, and what happened before the problem began. A motor, blower wheel, control, or power problem can produce overlapping symptoms; diagnosis comes before choosing replacement parts. The Upper West Side Garland project above shows a completed maintenance and repair assignment involving a damaged blower wheel and motor.' },
      { title: 'Oven maintenance in Manhattan, Brooklyn, and Queens', text: 'Restaurant, bakery, nonprofit, and community-kitchen operators can request planned oven maintenance alongside repair work. Send an equipment list, operating hours, and a time when each oven can be taken out of service. TCS confirms the model-specific cleaning, inspection, operating checks, and any separately approved repairs before scheduling. A repair visit can also help identify equipment to include in a future maintenance plan.' },
      { title: 'Brand and model matter', text: 'Lainox combi ovens, Cuppone pizza ovens and PizzaMaster electric pizza ovens have dedicated service-request pages below. TCS is an authorized service agent for Lainox and Cuppone. Other equipment is reviewed by model and scope, and listing a brand does not establish factory authorization, warranty coverage, or access to every replacement part. For warranty work, include the dealer or manufacturer work order so the correct approval process can be followed.' },
      { title: 'Check the equipment and its surroundings', text: 'A cooking complaint can involve the appliance, its controls, utilities, or the kitchen environment. TCS has specialized ventilation experience and can evaluate related airflow or hood complaints when they are part of the assignment. Gas piping, installation, and other regulated work are confirmed separately before anyone commits to the job.' },
      { title: 'Make the visit productive', text: 'Include the business address, model and serial number, fault code, operating symptoms, and best site contact. Tell us whether the equipment is gas or electric, whether building access requires an appointment, and whether the kitchen can release the equipment for testing. Model-specific diagnosis comes before a repair recommendation or parts order.' },
    ],
    related: [
      { href: '/services/commercial-kitchen-maintenance', label: 'Commercial kitchen preventive maintenance' },
      { href: '/services/electric-pizza-oven-repair', label: 'Electric pizza oven repair' },
      { href: '/services/turbochef-oven-repair', label: 'TurboChef CiBO+ repair at Chelsea Market' },
      { href: '/services/high-speed-oven-repair', label: 'High-speed and rapid cook oven repair' },
      { href: '/manufacturer-service/lainox', label: 'Lainox combi oven repair' },
      { href: '/manufacturer-service/cuppone', label: 'Cuppone pizza oven repair' },
      { href: '/services/cuppone-pizzaform-repair', label: 'Cuppone Pizzaform dough press repair' },
      { href: '/manufacturer-service/pizzamaster', label: 'PizzaMaster electric pizza oven repair' },
      { href: '/blog/commercial-pizza-oven-repair-service-record', label: 'After a pizza oven repair: service records and follow-up' },
      { href: '/blog/commercial-oven-not-heating-evenly', label: 'Commercial oven not heating evenly: what to record' },
      { href: '/blog/cuppone-pizzaform-and-donatello-repairs-queens-brooklyn', label: 'Cuppone repairs in Queens and Brooklyn' },
      { href: '/services/kitchen-ventilation', label: 'Kitchen ventilation diagnostics' },
    ],
    faqs: [
      { question: 'Can restaurant owners request cooking-equipment service directly?', answer: 'Yes. Send the manufacturer, model, serial number, symptoms, and service ZIP code. TCS confirms the scope, schedule, and equipment fit before accepting the assignment.' },
      { question: 'Can I request Garland convection oven repair in Manhattan?', answer: 'Yes. TCS has completed Garland oven maintenance and repair on the Upper West Side. Send the model, serial number, symptoms, and address so the scope, parts support, and scheduling can be confirmed for your equipment.' },
      { question: 'Do you offer planned commercial oven maintenance?', answer: 'Yes. Send the oven inventory, operating hours, service location, and access window. The maintenance scope and frequency are agreed around the equipment requirements and operating conditions, with repair recommendations reviewed separately.' },
      { question: 'Do you repair Lainox and Cuppone ovens?', answer: 'Yes. TCS is an authorized service agent for Lainox and Cuppone and accepts direct service requests for both. Use the brand pages to send equipment details. Parts availability and warranty coverage are confirmed for the specific job.' },
      { question: 'Do you cover Manhattan, Brooklyn, and New Jersey?', answer: 'TCS reviews requests across the five NYC boroughs and its North and Central Jersey service area. Coverage depends on job scope, scheduling, travel, and site access.' },
    ],
  },
  hvac: {
    slug: 'hvac',
    seoTitle: 'Commercial HVAC Repair | NYC & NJ',
    description: 'Commercial HVAC repair, troubleshooting, and maintenance requests in NYC and New Jersey. Rooftop units, comfort complaints, filters, and airflow.',
    title: 'Commercial HVAC service in NYC and New Jersey',
    intro: 'TCS reviews heating, cooling, airflow, and maintenance requests for restaurants and commercial facilities. Describe the occupied-space problem and the equipment involved so the scope can be confirmed before a visit.',
    availability: 'Commercial HVAC assignments are accepted after review of the equipment, location, schedule, and required scope. Refrigerant, gas, installation, and other licensed work must be confirmed before dispatch.',
    requestType: 'hvac-repair',
    equipment: ['Packaged rooftop units', 'Commercial split systems', 'Supply and return air systems', 'HVAC filters and accessible maintenance items', 'Related kitchen exhaust and makeup air systems'],
    symptoms: ['Dining room or commercial space will not cool', 'Heating does not maintain the occupied-space temperature', 'Weak supply air or uneven comfort between rooms', 'Recurring controls faults or equipment shutdowns', 'Kitchen becomes hot or drafty when the hood runs'],
    sections: [
      { title: 'Define the maintenance scope before choosing a visit schedule', text: 'For Manhattan, Brooklyn, and Queens restaurants, start with the units and areas served, who maintains each unit, and the current operating complaints. State whether the request covers room HVAC alone or also kitchen exhaust and makeup air. Ask which inspections, cleaning tasks, filters, other consumables, and functional checks are included for the installed equipment. The task list and frequency are confirmed after equipment review; a visit count alone does not define the work.' },
      { title: 'Agree on access, findings, and repair approval', text: 'Send the building contact, roof or mechanical-room access instructions, and permitted shutdown window. Ask for a visit record identifying units reached, work completed, observed concerns, and anything that could not be checked. Confirm how proposed repairs and parts are authorized and priced separately. If equipment already trips or a room has a persistent comfort problem, describe it before scheduling so diagnostic work can be scoped alongside maintenance. A maintenance request does not confirm a dispatch, a response guarantee, or parts availability.' },
      { title: 'Heating and cooling complaints need a complete picture', text: 'Record the thermostat setting, displayed temperature, occupied hours, and whether the problem affects one area or the whole building. Note whether the indoor fan runs, whether the problem changes with outdoor weather, and whether it follows the kitchen exhaust schedule. These observations help define the investigation without assuming which part has failed.' },
      { title: 'Rooftop units and planned maintenance', text: 'For a rooftop unit, send the model, serial number, unit number, and roof-access instructions. Maintenance planning starts with the equipment inventory and manufacturer requirements. Filter dimensions, access, operating hours, visible condition, and previous service records help establish a practical scope. Replacing a filter does not establish that the rest of the unit is operating correctly.' },
      { title: 'Restaurant HVAC and makeup air work together', text: 'A restaurant can have separate comfort-cooling and kitchen-airflow complaints at the same time. TCS specializes in tracing exhaust, makeup air, controls, and pressure relationships. If the kitchen becomes uncomfortable when the hood starts, mention that sequence. Related ventilation work can be evaluated alongside the HVAC complaint when it is included in the agreed scope.' },
      { title: 'Plan access and responsibility before the visit', text: 'Tell us who controls the equipment, whether the landlord has a service contractor, and whether roof access requires management approval. Share recent repair reports and any known warranty coverage. TCS confirms which work can be accepted and identifies scope that needs a separate appropriately qualified contractor before dispatch.' },
    ],
    related: [
      { href: '/blog/manhattan-commercial-hvac-maintenance-proposal', label: 'Compare a Manhattan HVAC maintenance proposal' },
      { href: '/blog/restaurant-hvac-or-makeup-air-problem', label: 'Restaurant too hot: HVAC or makeup air?' },
      { href: '/services/makeup-air-unit-repair', label: 'Makeup air unit repair' },
      { href: '/services/kitchen-air-balancing', label: 'Kitchen airflow and pressure diagnosis' },
      { href: '/locations', label: 'NYC and New Jersey service coverage' },
    ],
    faqs: [
      { question: 'Do you accept commercial HVAC repair requests?', answer: 'Yes. TCS reviews commercial HVAC troubleshooting, repair, and maintenance requests. Equipment, service scope, licensing requirements, access, and scheduling are confirmed before acceptance.' },
      { question: 'Can you help distinguish an AC problem from a ventilation problem?', answer: 'TCS can review comfort complaints together with exhaust, makeup air, controls, and pressure conditions when the assignment includes that scope. A hot kitchen does not identify the failed component by itself.' },
      { question: 'Can I request HVAC filter maintenance?', answer: 'Yes. Send the equipment inventory, filter dimensions if known, service address, access requirements, and desired maintenance schedule so TCS can review the scope.' },
    ],
  },
  refrigeration: {
    slug: 'refrigeration',
    seoTitle: 'Refrigeration Repair | NYC & NJ',
    description: 'Commercial refrigeration, walk-in cooler, and freezer repair inquiries in NYC and New Jersey. TCS reviews equipment, scope, and availability before scheduling.',
    title: 'Commercial refrigeration and walk-in cooler repair in NYC and NJ',
    intro: 'Send TCS your walk-in cooler, walk-in freezer, reach-in refrigerator, or prep-table repair inquiry. Include the equipment details, symptoms, and service location so the job can be reviewed before scheduling.',
    availability: 'TCS reviews commercial refrigeration repair requests individually. Equipment, repair scope, parts support, service location, and scheduling are confirmed before a visit.',
    requestType: 'refrigeration-repair',
    equipment: ['Walk-in coolers', 'Walk-in freezers', 'Reach-in refrigerators and freezers', 'Refrigerated prep tables and chef bases', 'Undercounter units and display cases'],
    symptoms: ['Temperature rises during service or fails to recover', 'Visible ice buildup or blocked interior airflow', 'Door does not close or seal consistently', 'Water collects inside or around the equipment', 'Controller shows an alarm or repeated shutdown'],
    sections: [
      { title: 'Walk-in cooler and freezer service begins with identification', text: 'A walk-in can have separate labels for the box, condensing unit, evaporator, and controls. Photograph the accessible data plates and record which equipment serves the affected box. A room label alone may not identify the components or replacement parts. Include prior repair invoices and any changes made before the temperature complaint began.' },
      { title: 'Record the condition before anyone resets the controls', text: 'Document the displayed temperature, an independent temperature reading if available, the time, door activity, and any alarm. Note whether a large delivery or an unusually busy service period preceded the problem. These records describe the operating conditions; they do not prove that the unit is low on refrigerant or that a particular component has failed.' },
      { title: 'Separate operator observations from technical work', text: 'Check that doors close and stored product is not blocking the normal interior air paths. Follow the equipment instructions for operator checks. Leave electrical panels, refrigerant connections, defrost settings, and protective controls to a qualified refrigeration contractor. Do not chip ice from a coil or repeatedly reset a tripping protective device.' },
      { title: 'Prepare a useful service handoff', text: 'Give the contractor the business address, equipment labels, symptoms, temperature history, and access details for both the indoor and outdoor components. Explain whether other equipment is affected. Follow the site food-safety procedures while arranging service; a website inquiry should never delay protecting product or contacting an available contractor.' },
    ],
    related: [
      { href: '/blog/walk-in-cooler-not-cooling-troubleshooting-guide', label: 'Walk-in cooler not cooling: an operator checklist' },
      { href: '/services/ice-machines', label: 'Commercial ice machine repair' },
      { href: '/services', label: 'Services TCS currently accepts' },
    ],
    faqs: [
      { question: 'Can I request walk-in cooler or freezer repair?', answer: 'Yes. Send the equipment model, symptoms, service location, and access details. TCS reviews each request individually and confirms the scope and schedule before accepting the job.' },
      { question: 'What information should I give a refrigeration contractor?', answer: 'Provide the service address, equipment model and serial numbers, displayed alarms, temperature history, operating symptoms, and access details for the condensing unit and evaporator.' },
      { question: 'Does a warm cooler mean it needs refrigerant?', answer: 'A temperature complaint alone does not identify the cause. Door condition, airflow, controls, operating load, and refrigeration components all need appropriate evaluation before a repair is recommended.' },
    ],
  },
  'ice-machines': {
    slug: 'ice-machines',
    seoTitle: 'Ice Machine Repair | NYC & NJ',
    description: 'Commercial ice machine repair inquiries in NYC and New Jersey. Send TCS the manufacturer, model, symptoms, and location to confirm scope and availability.',
    title: 'Commercial ice machine repair in NYC and New Jersey',
    intro: 'Ice machine stopped producing, making less ice, or displaying a fault? Restaurants, bars, hotels, and foodservice operators can send TCS the model, symptoms, and service location for individual review.',
    availability: 'TCS reviews commercial ice machine repair requests individually. Equipment, repair scope, parts support, service location, and scheduling are confirmed before a visit.',
    requestType: 'ice-machine-repair',
    equipment: ['Modular ice machines and separate storage bins', 'Undercounter commercial ice makers', 'Cube, nugget, and flake equipment', 'Ice and water dispensers', 'Water filtration and remote condenser arrangements'],
    symptoms: ['No ice production or lower output than usual', 'Machine stops with a displayed fault or alarm', 'Ice forms but does not release normally', 'Water leak or interrupted water supply', 'Production changes after maintenance or a water outage'],
    sections: [
      { title: 'Identify the machine, bin, and installation', text: 'The ice machine head and storage bin may have different labels. Record the machine model and serial number, ice type, water-filter information, and whether the condenser is nearby or remote. Hoshizaki, Manitowoc, Scotsman, and Ice-O-Matic equipment use different controls and procedures. Brand names here identify equipment categories. Warranty authorization is confirmed separately for the specific assignment.' },
      { title: 'Describe production instead of guessing at a failed part', text: 'Tell the service contractor whether the machine never starts, runs without producing, makes some ice, or stops with a full bin. Record the actual display or alarm pattern and when production changed. Include recent cleaning, filter changes, water interruptions, or nearby kitchen changes. The sequence is more useful than a request to replace a control board without diagnosis.' },
      { title: 'Use the instructions for the exact model', text: 'Consult the operator manual for permitted checks and cleaning procedures. Do not use a generic reset sequence, mix cleaning chemicals, bypass the bin control, or enter the electrical or refrigerant compartments. If there is suspected contamination, follow the site sanitation procedures and arrange appropriate service before returning the equipment to use.' },
      { title: 'Prepare for repair or planned maintenance', text: 'Keep the manual, model information, maintenance record, and water-filter details with the equipment inventory. Give the contractor clear access to the machine and any remote components. For a TCS service inquiry, include the business location, machine model, and whether you need repair or planned maintenance. TCS confirms the equipment fit and schedule before accepting the assignment.' },
    ],
    related: [
      { href: '/blog/commercial-ice-machine-not-making-ice', label: 'Ice machine not making ice: what to record' },
      { href: '/services/refrigeration', label: 'Walk-in and commercial refrigeration repair' },
      { href: '/services', label: 'Services TCS currently accepts' },
    ],
    faqs: [
      { question: 'Can I request commercial ice machine repair?', answer: 'Yes. Send the manufacturer, model, symptoms, and service location. TCS reviews each request individually and confirms whether the equipment, scope, and schedule fit before accepting the job.' },
      { question: 'Are Hoshizaki and Manitowoc troubleshooting steps interchangeable?', answer: 'Use the operator instructions for the exact machine model. Different equipment uses different controls, alarms, cleaning procedures, and installation requirements.' },
      { question: 'What should I send with an ice machine repair inquiry?', answer: 'Include the business name, service ZIP code, manufacturer, model, serial number if available, operating symptoms, and whether you need repair or planned maintenance. TCS will confirm the scope and scheduling before a visit.' },
    ],
  },
};

