import { PIZZA_OVEN_REPAIR_RECORD_POST } from '@/lib/pizza-oven-repair-record-post';
import { MANHATTAN_HVAC_MAINTENANCE_POST } from '@/lib/manhattan-hvac-maintenance-post';
import { BROOKLYN_HOOD_REPORT_POST } from '@/lib/brooklyn-hood-report-post';
import { CUPPONE_JOBS_POST } from '@/lib/cuppone-jobs-post';
import { COMMISSIONING_HANDOFF_POST } from '@/lib/commissioning-handoff-post';
import type { BlogPost } from '@/lib/blog-data';

export const GROWTH_POSTS: BlogPost[] = [
  PIZZA_OVEN_REPAIR_RECORD_POST,
  MANHATTAN_HVAC_MAINTENANCE_POST,
  CUPPONE_JOBS_POST,
  BROOKLYN_HOOD_REPORT_POST,
  COMMISSIONING_HANDOFF_POST,
  {
    slug: 'commercial-oven-not-heating-evenly',
    title: 'Commercial Oven Not Heating Evenly? What to Record Before a Service Call',
    description: 'Prepare a useful commercial oven repair request: cooking mode, load pattern, fault codes, model details, and conditions that help guide diagnosis.',
    date: '2026-10-24',
    category: 'Cooking Equipment',
    readTime: '4 min',
    content: `A commercial oven that produces uneven results can disrupt prep long before it stops completely. The useful first step is to document the pattern. A description such as "the rear tray browns first in convection mode" gives the service technician more to investigate than "the oven needs a new thermostat."

## Describe the cooking pattern

Record the cooking mode, set temperature, preheat procedure, approximate load, rack positions, and when the uneven result appears. Explain whether this is a new problem with an established recipe or a result seen after changing trays, loading, or settings.

If the complaint changes between steam, convection, or combination modes, note that difference. Keep a photo of the displayed fault code and the cooking result. These observations help narrow the investigation; they do not establish the failed component.

## Identify the exact oven

Photograph the model and serial number from an accessible data plate. Include whether the oven is gas or electric and whether it is a combi, convection, conveyor, or deck oven. A brand name alone may describe many different control systems and parts arrangements.

Keep previous service reports, recent parts invoices, and warranty information together. Tell the technician if the problem started after cleaning, maintenance, a utility interruption, or other work in the kitchen.

## Stay within the operator instructions

Use the manual for the exact model to check normal loading, rack placement, operating modes, and operator maintenance. Do not enter electrical compartments, adjust gas components, defeat door switches, or repeatedly reset a protective device. Those actions can hide the original fault or create a separate problem.

For Lainox equipment, the [manufacturer service information](https://www.lainox.com/en/centro-assistenza) provides the appropriate starting point for product support. Follow model-specific instructions rather than a reset procedure intended for a different oven.

## Include the kitchen conditions

Mention smoke-capture problems, unusual drafts, or kitchen pressure changes if they occur with the cooking complaint. The appliance and its surroundings may need separate checks. Do not assume that a ventilation complaint proves an oven fault, or that an oven repair will resolve the room conditions.

## Prepare the service request

- Business address and the person who can release the equipment for testing
- Manufacturer, model, serial number, and gas or electric configuration
- Cooking modes affected, fault information, and photos of the result
- Recent service, cleaning, or utility changes
- Access restrictions and times the equipment is available

TCS accepts [commercial cooking-equipment repair requests](/services/cooking-equipment) across its NYC and New Jersey service area after confirming the scope. Use the dedicated [Lainox combi oven](/manufacturer-service/lainox) or [Cuppone pizza oven](/manufacturer-service/cuppone) page when applicable. A detailed request helps confirm fit and prepare for the visit; it does not guarantee a diagnosis or parts availability before testing.`,
    faqs: [
      { question: 'Does uneven cooking mean the oven thermostat has failed?', answer: 'The cooking result alone does not identify a failed component. Record the cooking mode, loading pattern, rack positions, fault codes, and when the problem began so a technician can investigate the equipment and operating conditions.' },
      { question: 'What should I send with a commercial oven repair request?', answer: 'Send the business address, manufacturer, model, serial number, operating symptoms, displayed fault information, photos, and equipment-access requirements.' },
    ],
  },
  {
    slug: 'restaurant-hvac-or-makeup-air-problem',
    title: 'Restaurant Too Hot: Is It the HVAC, Makeup Air, or Both?',
    description: 'How NYC and NJ restaurant operators can document a hot kitchen or dining room before requesting HVAC and ventilation troubleshooting.',
    date: '2026-10-24',
    category: 'Commercial HVAC',
    readTime: '4 min',
    content: `When a restaurant becomes uncomfortable, the first request is often "check the AC." Before choosing a repair, describe where the heat is occurring and when it changes. A dining room that stays warm all day presents a different investigation from a kitchen that becomes drafty or uncomfortable when the hood starts.

## Map the complaint by area and time

Record which rooms are affected, the time of day, thermostat setting, displayed room temperature, and whether the restaurant is preparing food or serving a full dining room. Note if the condition started suddenly or developed over several weeks.

Ask staff what changes with the operating schedule. Does the complaint begin when the hood or makeup air unit starts? Is it limited to the cooking line? Does a separate dining-room zone behave differently? Avoid turning equipment off as an experiment while cooking; record the normal operating sequence instead.

## Distinguish the equipment involved

The rooftop unit or split system providing comfort cooling may be separate from the kitchen exhaust and makeup air equipment. Identify the unit labels if they are available in your maintenance records. Do not assume that every rooftop fan is part of the air conditioner.

Carrier's [commercial building information](https://www.carrier.com/commercial/en/us/healthy-buildings/) describes HVAC, ventilation, controls, and maintenance as related building considerations. At a restaurant, the service scope should identify which equipment and operating relationships will actually be evaluated.

## Share the recent history

Include filter service, belt replacement, thermostat changes, control adjustments, new cooking equipment, or changes to operating hours. Give the technician previous reports and the reason for any earlier repairs. A recent filter change is useful history, but it does not confirm the full system is working as intended.

## Arrange access before scheduling

Confirm who is responsible for the HVAC equipment and whether the landlord or building engineer controls roof access. Supply the unit number, model and serial information, roof-access procedure, and any vendor requirements. Technicians need permission and appropriate access before inspecting rooftop equipment.

## What to request

- For a comfort-cooling or heating complaint, describe the affected zone and equipment.
- For heat, smoke escape, or pressure changes associated with hood operation, include exhaust and makeup air symptoms.
- If both conditions occur, explain the sequence and ask which checks are included in the proposed scope.

TCS reviews [commercial HVAC requests](/services/hvac) and specializes in [kitchen airflow and pressure diagnosis](/services/kitchen-air-balancing). Related [makeup air problems](/services/makeup-air-unit-repair) can be evaluated when included in the assignment. Equipment fit, site access, schedule, and any required licensed scope are confirmed before dispatch.`,
    faqs: [
      { question: 'Does a hot restaurant kitchen always need a larger air conditioner?', answer: 'Temperature alone does not establish equipment size or the cause of the complaint. The HVAC equipment, cooking conditions, exhaust, makeup air, controls, and operating sequence may need to be evaluated.' },
      { question: 'What should I record before requesting restaurant HVAC service?', answer: 'Record the affected rooms, time of day, thermostat readings, cooking and exhaust schedule, recent maintenance, equipment labels, and roof-access requirements.' },
    ],
  },
  {
    slug: 'walk-in-cooler-not-cooling-troubleshooting-guide',
    title: 'Walk-In Cooler Not Cooling? An Operator Checklist Before Service',
    description: 'Document a walk-in cooler temperature problem with equipment labels, door and airflow observations, alarm history, and a clear contractor handoff.',
    date: '2026-03-27',
    updated: '2026-10-24',
    category: 'Refrigeration',
    readTime: '4 min',
    content: `If a walk-in cooler is not maintaining its normal temperature, protect product under your site's food-safety procedures and contact an available refrigeration contractor. The observations below can help the contractor prepare. They are not a substitute for diagnosis or a reason to delay service.

For a refrigeration or walk-in repair inquiry, send TCS the model, symptoms, and service location. Each request is reviewed individually, with scope and scheduling confirmed before a visit.

## Record the temperature and operating history

Write down the displayed temperature and the time. If an independent reading is available, record that too, along with how and where it was taken. Keep the alarm text or code before anyone changes settings or resets the controls.

Explain whether the problem began suddenly, follows busy service, or appeared after a delivery, maintenance visit, or power interruption. A history of when temperatures rise and recover gives the contractor useful context. It does not establish that the equipment needs refrigerant.

## Observe the door and stored product

Check whether the door closes normally and whether packaging prevents it from sealing. Look for visibly damaged gaskets. Note whether staff are holding the door open during deliveries or using the box differently from its usual operation.

From the normal accessible area, observe whether product blocks the interior air paths. Do not climb into unsafe positions, remove guards, or open equipment panels to inspect fans.

## Document ice and water without disturbing components

Photograph visible ice buildup, unusual water accumulation, or the location of a leak. Do not chip ice from the coil, apply an improvised heat source, or change defrost settings. A visible condition can have more than one cause and needs an appropriate investigation.

## Identify all the equipment

A walk-in box, evaporator, condensing unit, and controller may have different identification labels. Collect accessible model and serial details or existing equipment records. Tell the contractor where the outdoor unit is located and whether access is controlled by building management.

Use manufacturer information for the actual installed components. Hoshizaki's [manuals and guides](https://www.hoshizakiamerica.com/support/manuals/) are one example of a model-specific resource; use the correct manufacturer documents for your equipment.

## Give the contractor a complete handoff

- Business address, site contact, and access arrangements
- Model and serial details for the affected equipment
- Temperature readings, times, alarms, and photographs
- Recent deliveries, maintenance, settings changes, or utility interruptions
- Whether another cooler or freezer is affected

Leave electrical, controls, defrost, and refrigerant work to an appropriately qualified contractor. Repeated resets can obscure the original complaint and are not a repair plan.

For a service inquiry, see [commercial refrigeration and walk-in repair](/services/refrigeration). Include the equipment details and operating history above so TCS can review the assignment. You can also request [commercial ice machine repair](/services/ice-machines).`,
    faqs: [
      { question: 'Does a warm walk-in cooler automatically need refrigerant?', answer: 'No. A temperature complaint alone does not identify the cause. Record the operating history and arrange appropriate diagnosis before deciding on a repair.' },
      { question: 'Can I request walk-in cooler repair from TCS?', answer: 'Yes. Send the equipment model, symptoms, and service location. TCS reviews each request individually and confirms equipment fit, scope, and scheduling before accepting the job.' },
    ],
  },
  {
    slug: 'commercial-ice-machine-not-making-ice',
    title: 'Commercial Ice Machine Not Making Ice? What to Record Before Service',
    description: 'Prepare an ice machine service handoff with model details, actual fault information, production history, water-supply changes, and maintenance records.',
    date: '2026-03-25',
    updated: '2026-10-24',
    category: 'Ice Machines',
    readTime: '4 min',
    content: `When an ice machine stops producing, record what the machine is actually doing before guessing at a failed component. "Runs for a while, shows this alarm, and stops" is a more useful service description than "it needs a new board."

For an ice machine repair inquiry, send TCS the manufacturer, model, symptoms, and service location. TCS reviews each request individually and confirms the scope and schedule before accepting the assignment.

## Identify the machine and installation

Record the manufacturer, model, serial number, and ice type. A separate storage bin can have its own label, so make sure the information identifies the machine head. Tell the contractor whether it is an undercounter unit, a modular machine, or a dispenser and whether any condenser equipment is installed remotely.

Hoshizaki, Manitowoc, Scotsman, and other manufacturers use model-specific equipment and controls. Use the actual operator manual rather than a reset or cleaning sequence found for a similar-looking machine. Hoshizaki provides an official [manuals and guides directory](https://www.hoshizakiamerica.com/support/manuals/) for its equipment.

## Describe the production pattern

Explain whether the machine does not start, produces less than usual, forms ice without releasing it normally, or stops with an alarm. Record the displayed message or alarm pattern as it appears. Note whether the bin is full and whether the complaint is no production or insufficient output for the business's current demand.

Include when production changed and whether it followed maintenance, cleaning, a water outage, a filter change, or a power interruption. These observations help organize the call without diagnosing the machine remotely.

## Collect the maintenance and water-system information

Share the last service report and the water-filter model if known. Explain who maintains the machine and whether staff have noticed leaks or changes around it. Photographs from normal accessible areas can help show the installation, but do not open electrical compartments or remove protective panels to obtain them.

Cleaning chemicals, procedures, and service intervals must match the equipment instructions and site requirements. Do not mix chemicals or treat every production complaint as a reason to descale the machine. Cleaning and fault diagnosis are different tasks.

## Avoid repeated resets and bypasses

Keep the original fault information. Do not bypass the bin control, defeat a safety switch, or repeatedly reset a tripping protective device. If the equipment instructions call for stopping operation, follow them and arrange qualified service. Suspected contamination should be handled under the site's sanitation procedures before the equipment returns to use.

## Send a useful request

Provide the business address, equipment labels, production history, actual alarm information, recent maintenance, and access requirements for remote components. Ask the contractor to confirm equipment coverage and schedule before assuming a visit is booked.

Send a [commercial ice machine repair inquiry](/services/ice-machines) with the details above so TCS can review the job. For other cold-side equipment, see [commercial refrigeration and walk-in repair](/services/refrigeration).`,
    faqs: [
      { question: 'What information helps with an ice machine service request?', answer: 'Send the manufacturer, machine model and serial number, ice type, actual fault information, production symptoms, recent maintenance or water changes, business address, and equipment-access requirements.' },
      { question: 'Can I request commercial ice machine repair from TCS?', answer: 'Yes. Send the manufacturer, model, symptoms, and service location. TCS reviews each request individually and confirms the equipment fit, scope, and schedule before accepting the assignment.' },
    ],
  },
];
