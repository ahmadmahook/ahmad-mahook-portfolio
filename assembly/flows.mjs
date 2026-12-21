function flow(id, title, description, captions, tablet = false) {
  return {
    id, title, description, width: tablet ? 2048 : 2560, height: tablet ? 1536 : 1600,
    frames: captions.map((caption, i) => ({ caption, src: `mal-${id}-${i+1}.webp` })),
  };
}
export const administration = [
  flow("dashboard", "Dashboard", "The shift overview connects finished boxes to the registrations and errors behind them.", [
    "Morning shift across all lines. Each completed phone has five registered components.",
    "Filtering to Line A isolates Model A production in Hall 1.",
  ]),
  flow("operators", "Operators", "Employee records and assigned credentials live here. Station assignments happen when a manager configures a line.", [
    "Search the operator directory by name or employee number.",
    "Create a fictional operator account with assigned credentials.",
    "Update the employee record without changing the production line.",
  ]),
  flow("devices", "Devices", "The model defines what belongs in a box. Each required component has a barcode reference.", [
    "Compare defined models and their required contents.",
    "Configure Model A with five required components.",
  ]),
  flow("lines", "Production lines", "A line brings together a model, a working environment and a team. Each station handles exactly one component.", [
    "Review the lines by hall, shift and model.",
    "Choose a shared hall and shift, then select the device model.",
    "Assign an existing operator to each of Model A’s five stations.",
  ]),
  flow("reports", "Reports", "Managers could review production records or start with a single barcode and trace a box through the line.", [
    "Filter the continuous record list or export the filtered results.",
    "Look up a box using its barcode.",
    "Box B-042 links five component registrations to five operators and carton C-018.",
  ]),
  flow("settings", "System configuration", "Shared properties change infrequently. Updating them here supplies the choices in operational forms.", [
    "Hall and shift definitions supply the production line selectors.",
    "Illustrative role and permission examples only. Exact access rules are confidential.",
  ]),
];
export const operator = [
  flow("login", "Login", "Assigned credentials take the operator to their station for the shift.", [
    "Sign in with the fictional account assigned in Administration.",
    "Check the shift, line and assigned component before starting.",
  ], true),
  flow("assembly", "Assembly workflow", "Follow box B-042 from the phone station to the charger station.", [
    "Station 01 is ready for an incoming box.",
    "The operator scans B-042. The barcode identifies the box.",
    "Model A requires five parts. Only the phone is active at Station 01.",
    "The phone registers immediately. Place it in the box and pass it on.",
    "Station 01 automatically returns to the next box. No confirmation is needed.",
    "At Station 02, scanning B-042 shows the registered phone and activates the charger.",
    "The charger registers. The box continues to the battery station.",
  ], true),
  flow("exception", "Exception handling", "A mismatch needs a clear explanation and a manager’s judgment.", [
    "In this alternative example, Station 02 expects a charger.",
    "A battery barcode does not match. The operator is directed to the line manager.",
  ], true),
];
