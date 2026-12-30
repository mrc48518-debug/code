export type Rating = 1 | 2 | 3 | 4 | 5
export type Setting = 'Home' | 'Gym'

export type Exercise = {
  name: string
  focus: string
  equipment: string
  setting: Setting
  difficulty: Rating
  value: Rating
  accessibility: Rating
  pro: string
  con: string
  popularity?: { rank: number; share: number }
}

type Entry = [name: string, equipment: string, difficulty: Rating, value: Rating, accessibility: Rating, pro: string, con: string]

function group(setting: Setting, focus: string, entries: Entry[]): Exercise[] {
  return entries.map(([name, equipment, difficulty, value, accessibility, pro, con]) => ({
    name, equipment, difficulty, value, accessibility, pro, con, setting, focus,
  }))
}

const none = 'No equipment'
const chair = 'Sturdy chair'
const mat = 'Floor or mat'
const band = 'Resistance band'
const dumbbells = 'Dumbbells'
const bench = 'Dumbbells & bench'
const barbell = 'Barbell'
const rack = 'Barbell & rack'
const cable = 'Cable machine'
const pullupBar = 'Pull-up bar'
const kettlebell = 'Kettlebell'

export const homeExercises = [
  ...group('Home', 'Cardio', [
    ['Jumping jacks', none, 2, 4, 4, 'Combines quick footwork with an overhead reach.', 'Repeated landings can be noisy.'],
    ['Step jacks', none, 1, 4, 5, 'Keeps the jack rhythm with one foot grounded.', 'The slower pace may be too easy for faster intervals.'],
    ['March in place', none, 1, 4, 5, 'Fits into a small space and is easy to pace.', 'May offer little challenge for a brisk interval.'],
    ['Seated march', chair, 1, 3, 5, 'Lets you practice alternating leg lifts from a chair.', 'The chair limits how much you can move.'],
    ['High knees', none, 3, 4, 4, 'Raises the pace quickly without traveling far.', 'Fast knee lifts and landings take coordination.'],
    ['Shadowboxing', none, 2, 4, 4, 'Combines arm movements and footwork at an adjustable pace.', 'You need clear space around your arms.'],
    ['Skater hops', none, 4, 4, 3, 'Trains side-to-side movement and single-leg landings.', 'Requires lateral space and controlled landings.'],
    ['Mountain climbers', mat, 3, 4, 3, 'Pairs alternating knee drives with a plank position.', 'Sustained hand support can tire the wrists.'],
    ['Jump rope', 'Jump rope', 3, 4, 3, 'Makes cadence and interval length easy to track.', 'Needs overhead clearance and repeated landings.'],
    ['Burpee', none, 4, 4, 3, 'Combines a floor transition with a full-body cardio effort.', 'The repeated floor transitions are demanding.'],
  ]),
  ...group('Home', 'Legs & glutes', [
    ['Bodyweight squat', none, 2, 5, 5, 'Practices a squat anywhere with room to stand.', 'Bodyweight provides limited resistance over time.'],
    ['Chair sit-to-stand', chair, 1, 5, 5, 'Uses seat height as a consistent depth target.', 'A low chair can make the first rep harder.'],
    ['Wall sit', 'Wall', 2, 3, 5, 'Challenges the thighs without moving through repeated reps.', 'Strength work stays around one knee angle.'],
    ['Reverse lunge', none, 3, 5, 4, 'Trains one leg at a time with a backward step.', 'Requires space behind you and single-leg balance.'],
    ['Forward lunge', none, 3, 4, 4, 'Practices controlling a forward step.', 'The front leg must absorb forward momentum.'],
    ['Lateral lunge', none, 3, 4, 4, 'Trains strength through a sideways step.', 'Needs more side clearance than a split squat.'],
    ['Static split squat', none, 2, 5, 4, 'Trains each leg while the feet stay planted.', 'Staying steady can still be challenging.'],
    ['Step-up', 'Stable step', 2, 5, 4, 'Practices stepping up while loading one leg at a time.', 'Requires a surface that stays stable under load.'],
    ['Skater squat', none, 4, 4, 3, 'Provides a challenging single-leg squat without weights.', 'Depth is limited if single-leg balance gives out first.'],
    ['Pistol squat', none, 5, 3, 2, 'Builds skill in a deep, unsupported single-leg squat.', 'Demands substantial ankle mobility and balance.'],
  ]),
  ...group('Home', 'Glutes & hamstrings', [
    ['Glute bridge', mat, 1, 4, 4, 'Practices hip extension with the upper back supported.', 'Requires getting down to the floor.'],
    ['Single-leg glute bridge', mat, 3, 4, 3, 'Challenges one hip at a time with no added load.', 'Keeping the pelvis level takes practice.'],
    ['Marching glute bridge', mat, 3, 4, 3, 'Tests hip stability as one foot leaves the floor.', 'Holding the bridge can limit the number of marches.'],
    ['Frog pump', mat, 2, 3, 4, 'Offers a compact hip-extension variation.', 'The turned-out hip position is uncomfortable for some people.'],
    ['Quadruped hip extension', mat, 2, 3, 3, 'Moves one hip at a time with several points of support.', 'Kneeling and supporting weight on the hands may be limiting.'],
    ['Fire hydrant', mat, 2, 3, 3, 'Targets the side of the hip with no extra load.', 'The torso can rotate as the leg lifts.'],
    ['Banded clamshell', 'Loop band', 2, 3, 3, 'Adds resistance to a small hip-rotation movement.', 'Requires floor access and a loop band.'],
    ['Side-lying leg raise', mat, 1, 3, 4, 'Trains the outer hip in a stable side-lying position.', 'There is limited room to increase load without equipment.'],
    ['Hamstring walkout', mat, 3, 4, 3, 'Increases hamstring demand as the feet move away from the hips.', 'It is easy to lose hip height as the legs extend.'],
    ['Sliding leg curl', 'Sliders & smooth floor', 4, 4, 3, 'Trains knee flexion without a curl machine.', 'Requires a surface that lets the heels slide evenly.'],
  ]),
  ...group('Home', 'Chest & arms', [
    ['Knee push-up', mat, 2, 4, 4, 'Reduces the load compared with a toe-supported push-up.', 'Requires kneeling and putting weight through the wrists.'],
    ['Wall push-up', 'Wall', 1, 4, 5, 'Practices a press without a floor transfer.', 'Resistance is limited even with a longer stance.'],
    ['Incline push-up', 'Stable counter', 2, 5, 4, 'Surface height lets you adjust how much weight you press.', 'Requires a fixed surface at a suitable height.'],
    ['Standard push-up', mat, 3, 5, 4, 'Works pressing strength and trunk control together.', 'The starting load can be challenging to scale.'],
    ['Close-grip push-up', mat, 4, 4, 3, 'Places more demand on the triceps.', 'A narrow hand position can be uncomfortable.'],
    ['Decline push-up', 'Stable step', 4, 4, 3, 'Adds pressing demand by elevating the feet.', 'Requires a secure step and more shoulder strength.'],
    ['Paused push-up', mat, 4, 4, 3, 'Adds control near the bottom of the press.', 'A full pause makes fewer reps manageable.'],
    ['Archer push-up', mat, 5, 3, 2, 'Shifts more pressing load to one side at a time.', 'Needs a wide stance and considerable starting strength.'],
    ['Dumbbell floor press', dumbbells, 2, 5, 3, 'Trains horizontal pressing without a bench.', 'The floor limits how far the upper arms can lower.'],
    ['Band triceps extension', band, 2, 3, 3, 'Makes arm isolation possible with portable equipment.', 'Band tension changes substantially through the movement.'],
  ]),
  ...group('Home', 'Back & shoulders', [
    ['One-arm dumbbell row', dumbbells, 2, 5, 3, 'Loads each side independently with little equipment.', 'Grip or torso support can limit the load.'],
    ['Seated band row', band, 2, 5, 3, 'Trains horizontal pulling with a portable setup.', 'You need a setup that keeps the band from slipping.'],
    ['Band pull-apart', band, 1, 3, 4, 'Works the rear shoulders with little setup.', 'Resistance is concentrated near the end of the pull.'],
    ['Prone Y raise', mat, 2, 3, 4, 'Practices reaching overhead against gravity without weights.', 'Requires lying face down with space to reach.'],
    ['Prone T raise', mat, 2, 3, 4, 'Challenges the rear shoulders with arms out to the sides.', 'The movement is small and hard to load progressively.'],
    ['Reverse snow angel', mat, 2, 3, 4, 'Moves the shoulders through several angles from one position.', 'Arm clearance and shoulder range can limit it.'],
    ['Pike push-up', mat, 4, 4, 3, 'Trains an overhead-style press with bodyweight.', 'Requires both shoulder strength and tolerance for an inverted position.'],
    ['Standing band overhead press', band, 2, 4, 3, 'Provides a vertical press without a rack.', 'The band is hardest to stretch near the top.'],
    ['Dumbbell lateral raise', dumbbells, 2, 4, 3, 'Targets the side of the shoulders with light weights.', 'Large weight jumps can be hard to manage.'],
    ['Prone back extension', mat, 2, 3, 4, 'Trains trunk extension using a short floor-based range.', 'Progressing resistance is awkward without equipment.'],
  ]),
  ...group('Home', 'Core', [
    ['Front plank', mat, 2, 4, 4, 'Trains a steady trunk without repeated bending.', 'It is easy to hold your breath as the set gets harder.'],
    ['Side plank', mat, 3, 4, 3, 'Trains side-to-side trunk stability.', 'The supporting shoulder can fatigue before the trunk.'],
    ['Bent-knee side plank', mat, 2, 4, 4, 'Shortens the lever while keeping the side support challenge.', 'Still requires weight through one forearm.'],
    ['Dead bug', mat, 2, 5, 4, 'Pairs changing arm and leg positions with a steady torso.', 'The movement slows when you focus on precise control.'],
    ['Bird dog', mat, 2, 5, 4, 'Practices keeping the trunk steady during opposite-limb reaches.', 'Kneeling or wrist loading can be limiting.'],
    ['Hollow-body hold', mat, 4, 4, 3, 'Challenges the trunk with a long lever.', 'Maintaining the position gets harder as the legs lower.'],
    ['Reverse crunch', mat, 2, 3, 4, 'Trains the abdominals with a short pelvic curl.', 'Swinging the legs can replace the intended movement.'],
    ['Plank shoulder tap', mat, 3, 4, 3, 'Challenges the torso to stay steady as one hand lifts.', 'Increasing pace can make unwanted rotation hard to control.'],
    ['Bear plank', mat, 3, 4, 3, 'Adds a short knee hover to a four-point setup.', 'Requires sustained support on the hands and toes.'],
    ['Seated knee tuck', chair, 2, 3, 4, 'Offers a seated trunk and hip-flexion exercise.', 'The chair must stay steady as your legs move.'],
  ]),
  ...group('Home', 'Ankles & balance', [
    ['Standing calf raise', 'Wall for support', 1, 4, 5, 'Lets you train both calves with optional hand support.', 'Flat ground limits the stretch at the bottom.'],
    ['Single-leg calf raise', 'Wall for support', 3, 4, 4, 'Makes each calf work independently without weights.', 'Balance can limit the set before the calf tires.'],
    ['Seated calf raise', chair, 1, 3, 5, 'Trains the calf with the knee bent and the body supported.', 'Bodyweight alone offers little resistance while seated.'],
    ['Tibialis raise', 'Wall', 1, 3, 5, 'Trains lifting the toes toward the shins.', 'The range of motion is short.'],
    ['Heel-to-toe walk', none, 2, 4, 4, 'Practices balance while moving along a narrow line.', 'Needs a clear path with space to recover a step.'],
    ['Single-leg stand', none, 2, 4, 4, 'Makes balance practice possible in a small space.', 'Some people will need a nearby support.'],
    ['Single-leg clock reach', none, 3, 4, 3, 'Challenges balance as the free foot reaches in several directions.', 'The standing hip and ankle have to control every reach.'],
    ['Knee-to-wall ankle mobilization', 'Wall', 1, 4, 5, 'Provides a consistent target for ankle range practice.', 'Useful range depends on where the foot is placed.'],
    ['Lateral step-over', 'Low stable obstacle', 2, 4, 4, 'Practices clearing an obstacle from the side.', 'Obstacle height and floor clearance need attention.'],
    ['Ankle circles', chair, 1, 3, 5, 'Allows gentle ankle movement while seated.', 'Provides little strength challenge.'],
  ]),
  ...group('Home', 'Mobility', [
    ['Cat-cow', mat, 1, 4, 4, 'Moves the spine through alternating rounded and arched positions.', 'Requires kneeling and hand support.'],
    ['Open book rotation', mat, 1, 4, 4, 'Practices upper-back rotation in a supported position.', 'Needs enough space to reach an arm to the side.'],
    ['Quadruped thoracic rotation', mat, 2, 4, 3, 'Focuses on upper-back rotation from a compact setup.', 'One arm supports the body while the other moves.'],
    ['90/90 hip switch', mat, 3, 4, 3, 'Practices moving between two hip-rotation positions.', 'Sitting upright may be difficult with limited hip range.'],
    ['Seated figure-four stretch', chair, 1, 3, 5, 'Targets the back of the hip from a chair.', 'Crossing the ankle over the knee can be uncomfortable.'],
    ['Half-kneeling hip flexor stretch', mat, 1, 4, 3, 'Offers a position for working on hip extension range.', 'Kneeling pressure can limit comfort.'],
    ['Wall slide', 'Wall', 2, 4, 5, 'Gives feedback as the arms move overhead.', 'Maintaining wall contact may limit the height of the reach.'],
    ['Doorway chest stretch', 'Doorframe', 1, 3, 5, 'Provides a standing position for stretching the front of the chest.', 'Needs a doorway at a comfortable arm height.'],
    ['Adductor rock-back', mat, 2, 4, 3, 'Lets you adjust an inner-thigh stretch by shifting your hips.', 'Needs floor access and room to extend a leg.'],
    ['Standing calf stretch', 'Wall', 1, 4, 5, 'Uses the wall for support and lets you adjust stance length.', 'The heel may lift if the step is too long.'],
  ]),
  ...group('Home', 'Dumbbell strength', [
    ['Goblet squat', dumbbells, 2, 5, 3, 'The front-held weight gives a clear counterbalance in the squat.', 'Holding the weight can limit how much the legs are loaded.'],
    ['Dumbbell Romanian deadlift', dumbbells, 3, 5, 3, 'Makes the hip hinge progressively loadable at home.', 'Grip may fatigue as the dumbbells get heavier.'],
    ['Dumbbell reverse lunge', dumbbells, 3, 5, 3, 'Adds load to a controlled stepping pattern.', 'Extra load increases the balance demand.'],
    ['Dumbbell suitcase deadlift', dumbbells, 3, 4, 3, 'A one-sided load challenges the trunk during a hinge.', 'Keeping the torso from leaning takes practice.'],
    ['Dumbbell hammer curl', dumbbells, 2, 3, 3, 'Uses a neutral grip to train the upper arms and forearms.', 'It trains a narrow movement pattern.'],
    ['Dumbbell overhead triceps extension', dumbbells, 2, 3, 3, 'Loads elbow extension in an overhead position.', 'Requires comfortable overhead arm range.'],
    ['Dumbbell push press', dumbbells, 4, 4, 3, 'Combines leg drive with overhead pressing.', 'Timing the leg drive and press takes practice.'],
    ['Dumbbell thruster', dumbbells, 4, 4, 3, 'Combines a squat and press in one continuous move.', 'The shoulders may limit the weight before the legs do.'],
    ['Renegade row', dumbbells, 4, 4, 2, 'Combines a dumbbell pull with an anti-rotation challenge.', 'Needs stable dumbbells and substantial hand support.'],
    ['Farmer march in place', dumbbells, 3, 4, 3, 'Trains grip and upright control without a walking lane.', 'Heavy weights make foot clearance more important.'],
  ]),
  ...group('Home', 'Pilates & controlled movement', [
    ['Pilates hundred', mat, 3, 3, 3, 'Pairs rhythmic arm motion with sustained trunk control.', 'The leg position can make the hold tiring quickly.'],
    ['Pilates roll-up', mat, 3, 3, 3, 'Practices a slow transition from lying to sitting.', 'Moving smoothly requires trunk control and flexibility.'],
    ['Single-leg stretch', mat, 2, 3, 4, 'Coordinates alternating knee movements with a steady upper body.', 'Holding the head up can fatigue the neck.'],
    ['Double-leg stretch', mat, 3, 3, 3, 'Challenges trunk control as the arms and legs reach away.', 'Longer reaches can make the lower back hard to control.'],
    ['Side kick series', mat, 2, 3, 4, 'Works hip control while the leg moves forward and back.', 'Keeping the torso steady limits how far the leg can swing.'],
    ['Swimming prep', mat, 2, 3, 4, 'Practices opposite arm and leg lifts while lying face down.', 'Needs room for the arms to reach overhead.'],
    ['Spine stretch forward', mat, 2, 3, 4, 'Offers a controlled seated movement through the spine.', 'Straight-leg sitting can be uncomfortable.'],
    ['Saw', mat, 3, 3, 3, 'Combines seated trunk rotation with a forward reach.', 'Needs both seated balance and comfortable rotation.'],
    ['Pilates leg circles', mat, 2, 3, 4, 'Challenges hip control while the torso stays supported.', 'A large circle can make the pelvis rock.'],
    ['Quadruped rock-back', mat, 1, 3, 4, 'Lets you explore hip flexion at a self-selected depth.', 'Requires tolerance for kneeling and hand support.'],
  ]),
]

const popularGymExercises: Exercise[] = [
  ...group('Gym', 'Chest & arms', [['Bench press', 'Barbell & bench', 3, 5, 2, 'Makes horizontal pressing easy to load and track.', 'Needs a bench and suitable safeties or a spotter.']]),
  ...group('Gym', 'Legs & glutes', [['Barbell squat', rack, 4, 5, 2, 'Loads the legs and trunk together in a squat.', 'Requires a rack and practice controlling depth under load.']]),
  ...group('Gym', 'Glutes & back', [['Deadlift', barbell, 4, 5, 2, 'Trains a loaded hip hinge from a repeatable floor height.', 'Grip and technique can limit heavy sets.']]),
  ...group('Gym', 'Back', [['Lat pulldown', cable, 2, 5, 2, 'Lets you adjust vertical pulling resistance in small increments.', 'Requires a machine and an overhead reach.']]),
  ...group('Gym', 'Shoulders & arms', [['Overhead press', barbell, 3, 5, 2, 'Trains a loadable vertical press from standing.', 'Requires comfortable overhead shoulder range.']]),
  ...group('Gym', 'Back', [['Barbell row', barbell, 3, 5, 2, 'Loads the upper back through a horizontal pull.', 'Holding a bent-over position can tire the lower back.']]),
].map((exercise, index) => ({
  ...exercise,
  popularity: { rank: index + 1, share: [9.7, 7.0, 5.0, 3.8, 3.4, 3.2][index] },
}))

export const gymExercises = [
  ...popularGymExercises,
  ...group('Gym', 'Chest', [
    ['Dumbbell bench press', bench, 3, 5, 3, 'Lets each arm move on its own path.', 'Getting heavy dumbbells into position takes effort.'],
    ['Incline dumbbell press', 'Dumbbells & incline bench', 3, 5, 3, 'Adds an upward pressing angle with independent weights.', 'Requires an adjustable bench and a stable setup.'],
    ['Incline barbell press', 'Barbell & incline bench', 3, 4, 2, 'Makes incline pressing easy to load consistently.', 'Needs an incline station and suitable safeties.'],
    ['Chest press machine', 'Chest press machine', 2, 5, 2, 'Offers a supported press with quick weight changes.', 'The fixed handle path may not suit everyone.'],
    ['Pec deck fly', 'Pec deck', 2, 3, 2, 'Targets the chest with a supported torso.', 'The machine limits the path and press variations.'],
    ['Standing cable fly', cable, 3, 3, 2, 'Lets you adjust the pull angle with pulley height.', 'Two pulleys and room between them are usually needed.'],
    ['Dumbbell fly', bench, 3, 3, 3, 'Uses a wide arc for chest isolation.', 'The long lever makes the bottom position demanding.'],
    ['Assisted chest dip', 'Assisted dip machine', 3, 4, 2, 'Reduces the load while you practice a dip.', 'The station geometry fixes hand spacing.'],
    ['Close-grip bench press', 'Barbell & bench', 3, 4, 2, 'Makes a triceps-focused press progressively loadable.', 'Requires a bench and careful setup under the bar.'],
    ['Paused bench press', 'Barbell & bench', 4, 4, 2, 'Builds control at the bottom of a barbell press.', 'The pause usually reduces the manageable weight.'],
  ]),
  ...group('Gym', 'Back', [
    ['Pull-up', pullupBar, 4, 5, 3, 'Trains a full bodyweight vertical pull.', 'Your bodyweight sets the starting resistance.'],
    ['Chin-up', pullupBar, 4, 5, 3, 'Adds elbow-flexor demand to a vertical pull.', 'The palms-up grip may feel less comfortable for some wrists.'],
    ['Assisted pull-up', 'Assisted pull-up machine', 3, 5, 2, 'Lets you reduce the load in measured steps.', 'Requires a specialized machine to track assistance.'],
    ['Neutral-grip pulldown', 'Cable machine & neutral handle', 2, 5, 2, 'Offers a vertical pull with the palms facing each other.', 'Needs the right handle attachment.'],
    ['Seated cable row', cable, 2, 5, 2, 'Makes horizontal pulling load easy to adjust.', 'Moving the torso too much changes the exercise.'],
    ['Chest-supported dumbbell row', 'Dumbbells & incline bench', 2, 5, 3, 'Supports the torso so the upper back can drive the pull.', 'Requires an adjustable bench.'],
    ['T-bar row', 'T-bar row station', 3, 4, 2, 'Allows a heavier close-grip horizontal pull.', 'Needs a station or a suitable barbell attachment.'],
    ['Straight-arm cable pulldown', cable, 2, 3, 2, 'Trains shoulder extension with little elbow motion.', 'Requires space away from a high pulley.'],
    ['One-arm cable row', cable, 3, 4, 2, 'Trains and compares each side independently.', 'Both sides take separate sets to complete.'],
    ['Inverted row', 'Rack & secured bar', 3, 4, 2, 'Body angle gives you a way to change pulling resistance.', 'Needs a bar secured at a suitable height.'],
  ]),
  ...group('Gym', 'Shoulders', [
    ['Seated dumbbell shoulder press', bench, 3, 5, 3, 'The seat supports the trunk while the arms press independently.', 'Raising heavy dumbbells to shoulder height can be awkward.'],
    ['Arnold press', dumbbells, 3, 4, 3, 'Combines shoulder rotation with an overhead press.', 'The rotating path takes more coordination.'],
    ['Single-arm landmine press', 'Landmine & barbell', 3, 5, 2, 'Offers an angled press with a guided bar path.', 'Requires a landmine setup and room around the bar.'],
    ['Cable lateral raise', cable, 2, 4, 2, 'Keeps resistance on the shoulder early in the raise.', 'Each arm needs its own set at a low pulley.'],
    ['Machine lateral raise', 'Lateral raise machine', 2, 4, 2, 'Supports easy load changes for shoulder isolation.', 'Pad placement may limit how well the machine fits.'],
    ['Reverse pec deck', 'Pec deck', 2, 4, 2, 'Supports the chest while targeting the rear shoulders.', 'The available range depends on machine adjustments.'],
    ['Cable face pull', 'Cable machine & rope', 2, 4, 2, 'Trains the rear shoulders using an adjustable cable line.', 'Requires a rope attachment and a consistent stance.'],
    ['Dumbbell rear delt fly', dumbbells, 3, 3, 3, 'Targets the rear shoulders using readily available weights.', 'The hinged stance can tire the trunk.'],
    ['Dumbbell shrug', dumbbells, 1, 3, 3, 'Trains upper-trap elevation with simple setup.', 'Grip can limit long or heavy sets.'],
    ['Machine shoulder press', 'Shoulder press machine', 2, 4, 2, 'Makes overhead pressing load quick to adjust.', 'The seat and handles fix much of the movement path.'],
  ]),
  ...group('Gym', 'Legs & thighs', [
    ['Leg press', 'Leg press machine', 2, 5, 2, 'Loads the legs with the torso supported.', 'Machine geometry affects how much depth is comfortable.'],
    ['Hack squat', 'Hack squat machine', 3, 5, 2, 'Guides a loadable squat pattern with back support.', 'Requires a machine whose stance and angles fit you.'],
    ['Front squat', rack, 4, 5, 2, 'Combines thigh loading with an upright trunk challenge.', 'Supporting the bar at the shoulders takes mobility and practice.'],
    ['Safety-bar squat', 'Safety squat bar & rack', 4, 4, 1, 'Uses forward-facing handles for a different bar position.', 'The specialty bar is rarely available at home.'],
    ['Leg extension', 'Leg extension machine', 2, 4, 2, 'Makes it easy to isolate and load knee extension.', 'Provides less practice for multi-joint movements.'],
    ['Dumbbell Bulgarian split squat', bench, 4, 5, 3, 'Loads each front leg independently through a long range.', 'Balance and the elevated rear foot can limit depth.'],
    ['Smith-machine squat', 'Smith machine', 3, 4, 2, 'Allows you to use a guided bar with adjustable stops.', 'The fixed bar path constrains foot placement.'],
    ['Belt squat', 'Belt squat machine', 3, 4, 1, 'Places the external load around the hips.', 'Requires a specialized station and belt fit.'],
    ['Dumbbell walking lunge', dumbbells, 3, 5, 3, 'Adds load to a stepping pattern over distance.', 'Needs an open lane and steady foot placement.'],
    ['Landmine squat', 'Landmine & barbell', 3, 4, 2, 'The angled weight offers a counterbalance through the squat.', 'Needs an anchor and enough room in front of it.'],
  ]),
  ...group('Gym', 'Glutes & hamstrings', [
    ['Barbell Romanian deadlift', barbell, 4, 5, 2, 'Loads the hip hinge while keeping tension between reps.', 'Hip range and grip can limit depth and weight.'],
    ['Barbell hip thrust', 'Barbell, pad & bench', 3, 5, 2, 'Lets you add measurable resistance to hip extension.', 'Setting up the pad, bar and bench takes time.'],
    ['Seated leg curl', 'Seated leg curl machine', 2, 4, 2, 'Isolates knee flexion with the torso supported.', 'Requires a machine that aligns well with your knees.'],
    ['Lying leg curl', 'Lying leg curl machine', 2, 4, 2, 'Loads the hamstrings from a supported prone position.', 'Lying face down or positioning the pad may feel awkward.'],
    ['Cable pull-through', 'Cable machine & rope', 3, 4, 2, 'Trains a hinge with the load pulling from behind.', 'Requires a low pulley and enough clear space ahead.'],
    ['Trap-bar deadlift', 'Trap bar', 3, 5, 2, 'Centers the load around the body with neutral handles.', 'Requires a specialty bar.'],
    ['Sumo deadlift', barbell, 4, 4, 2, 'Offers a wide-stance option for pulling from the floor.', 'Requires a comfortable wide stance and room around the bar.'],
    ['Barbell good morning', rack, 5, 3, 2, 'Uses a back-loaded hinge to train the posterior chain.', 'Bar placement and trunk control take substantial practice.'],
    ['Cable glute kickback', 'Cable machine & ankle strap', 2, 3, 2, 'Loads hip extension one leg at a time.', 'Requires an ankle strap and balance on the standing leg.'],
    ['45-degree back extension', 'Back extension bench', 2, 4, 2, 'Supports the hips while you train hip and trunk extension.', 'Pad height affects the usable range.'],
  ]),
  ...group('Gym', 'Arms', [
    ['Barbell curl', barbell, 2, 4, 3, 'Makes bilateral biceps loading easy to track.', 'The straight bar sets both hands at one angle.'],
    ['EZ-bar curl', 'EZ bar', 2, 4, 3, 'Offers an angled grip for biceps training.', 'Requires a specialty bar and safe changes of plates.'],
    ['Preacher curl', 'Preacher bench & dumbbells', 2, 3, 2, 'Supports the upper arm to limit swinging.', 'The pad fixes the shoulder angle.'],
    ['Incline dumbbell curl', 'Dumbbells & incline bench', 2, 3, 3, 'Trains elbow flexion with the arms behind the torso.', 'Needs an adjustable bench and comfortable shoulder extension.'],
    ['Cable biceps curl', cable, 2, 4, 2, 'Makes small changes in resistance convenient.', 'The direction of resistance depends on where you stand.'],
    ['Rope triceps pushdown', 'Cable machine & rope', 2, 4, 2, 'Lets the hands separate as the elbows extend.', 'Needs a high pulley and rope attachment.'],
    ['Straight-bar triceps pushdown', 'Cable machine & straight bar', 2, 4, 2, 'Uses a stable attachment for loadable elbow extension.', 'The bar sets the hand angle and spacing.'],
    ['Cable overhead triceps extension', 'Cable machine & rope', 3, 4, 2, 'Loads the triceps with the upper arms overhead.', 'Requires shoulder range and room in front of a pulley.'],
    ['Dumbbell skull crusher', bench, 3, 3, 3, 'Lets each arm move independently during elbow extension.', 'Controlling the weights near the head takes care.'],
    ['Reverse curl', 'EZ bar', 2, 3, 3, 'Trains elbow flexion with added forearm demand.', 'Grip or wrist position may limit the load.'],
  ]),
  ...group('Gym', 'Calves & hips', [
    ['Standing machine calf raise', 'Standing calf raise machine', 2, 4, 2, 'Makes calf raises loadable with a consistent setup.', 'The shoulder pads must fit at the right height.'],
    ['Seated machine calf raise', 'Seated calf raise machine', 2, 4, 2, 'Adds resistance with the knees bent.', 'Pressure from the pads can limit comfort.'],
    ['Leg press calf raise', 'Leg press machine', 3, 3, 2, 'Loads ankle movement while the back is supported.', 'Foot position on the platform needs extra attention.'],
    ['Smith-machine calf raise', 'Smith machine & platform', 3, 3, 2, 'The guided bar makes reps straightforward to load.', 'Requires a stable platform and correct stop height.'],
    ['Hip abduction machine', 'Hip abduction machine', 2, 3, 2, 'Makes outer-hip isolation easy to load.', 'The movement takes place in a fixed seated position.'],
    ['Hip adduction machine', 'Hip adduction machine', 2, 3, 2, 'Isolates the inner thighs with adjustable resistance.', 'You need to set a comfortable starting width.'],
    ['Cable standing hip abduction', 'Cable machine & ankle strap', 3, 4, 2, 'Trains the outer hip while standing on the other leg.', 'Balance can limit how much resistance is practical.'],
    ['Cable standing hip adduction', 'Cable machine & ankle strap', 3, 4, 2, 'Trains the inner thigh through an adjustable cable pull.', 'Needs a stable stance and safe cable clearance.'],
    ['Reverse hyperextension', 'Reverse hyper machine', 3, 3, 1, 'Supports the torso and leaves both legs free to move.', 'The machine is uncommon and the swing needs control.'],
    ['Smith-machine hip thrust', 'Smith machine, pad & bench', 3, 4, 2, 'Provides a guided hip-thrust path with easy loading.', 'The bench must line up with the fixed bar path.'],
  ]),
  ...group('Gym', 'Core & carries', [
    ['Cable Pallof press', cable, 2, 5, 2, 'Challenges the trunk to resist rotation.', 'Requires side clearance at an adjustable pulley.'],
    ['Kneeling cable crunch', 'Cable machine & rope', 3, 4, 2, 'Makes trunk flexion progressively loadable.', 'Needs kneeling space and a high cable attachment.'],
    ['Hanging knee raise', pullupBar, 3, 4, 3, 'Challenges the trunk during a hanging knee lift.', 'Grip may fail before the trunk muscles fatigue.'],
    ['Hanging straight-leg raise', pullupBar, 5, 4, 2, 'Uses a longer lever for a harder hanging raise.', 'Needs strong grip, hip range and swing control.'],
    ['Captain’s chair knee raise', 'Vertical knee raise station', 3, 4, 2, 'Supports the forearms during a knee raise.', 'Requires a station with a comfortable fit.'],
    ['Ab wheel rollout', 'Ab wheel', 4, 4, 3, 'Extending the reach increases the trunk challenge.', 'Requires floor space and controlled shoulder movement.'],
    ['Farmer carry', dumbbells, 2, 5, 3, 'Trains grip and upright control while walking.', 'Requires an open lane and room to turn.'],
    ['Suitcase carry', kettlebell, 2, 5, 3, 'A load on one side challenges upright trunk control.', 'Needs separate trips for each side and an open lane.'],
    ['Cable wood chop', cable, 3, 4, 2, 'Makes a diagonal rotational pattern loadable.', 'Requires a clear area for the handle to travel.'],
    ['Medicine ball slam', 'Slam ball & approved area', 3, 4, 2, 'Offers a short burst of full-body power.', 'Creates noise and needs appropriate space and equipment.'],
  ]),
  ...group('Gym', 'Cardio', [
    ['Treadmill walking', 'Treadmill', 1, 5, 2, 'Makes pace and incline easy to track indoors.', 'Requires stepping onto and using a moving belt.'],
    ['Treadmill running', 'Treadmill', 3, 5, 2, 'Lets you track speed and repeat timed intervals.', 'A moving belt and repeated landings take practice.'],
    ['Upright bike', 'Stationary bike', 1, 5, 2, 'Resistance can change without changing body position.', 'An upright saddle position may be uncomfortable.'],
    ['Recumbent bike', 'Recumbent bike', 1, 5, 2, 'Provides back support while you set your own pace.', 'Getting into the seat depends on the frame design.'],
    ['Elliptical trainer', 'Elliptical', 2, 4, 2, 'Keeps the feet supported on moving pedals.', 'The fixed stride may not match your preferred step length.'],
    ['Rowing ergometer', 'Rowing machine', 3, 5, 2, 'Combines leg drive and an upper-body pull while seated.', 'Timing the drive and recovery takes practice.'],
    ['Stair climber', 'Stair climber', 3, 4, 2, 'Makes stair-stepping pace measurable indoors.', 'Stepping continuously can fatigue the legs early.'],
    ['Air bike', 'Air bike', 2, 4, 2, 'Uses both arms and legs and responds to pace.', 'The fan can be noisy during hard efforts.'],
    ['Ski ergometer', 'Ski ergometer', 3, 4, 1, 'Offers a rhythmic pulling option for cardio intervals.', 'Requires overhead reach and equipment that is less common.'],
    ['Battle rope waves', 'Battle ropes', 3, 4, 2, 'Provides stationary intervals with adjustable rhythm.', 'Needs a secure anchor and a long, clear space.'],
  ]),
  ...group('Gym', 'Power & full body', [
    ['Kettlebell swing', kettlebell, 4, 5, 3, 'Trains a fast hip hinge with a compact setup.', 'The bell’s momentum makes timing important.'],
    ['Kettlebell clean', kettlebell, 4, 4, 3, 'Trains moving a bell from a hinge into the rack position.', 'Poor timing can make the bell bump the forearm.'],
    ['Kettlebell snatch', kettlebell, 5, 4, 2, 'Combines a fast hinge with an overhead catch.', 'Requires advanced bell control and comfortable overhead range.'],
    ['Turkish get-up', kettlebell, 5, 4, 2, 'Trains several floor-to-standing transitions under a load.', 'The sequence is complex and requires room to move.'],
  ]),
]
