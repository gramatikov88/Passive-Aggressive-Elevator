import { MoveResult } from '../types';

export const START_FLOOR = 88;
export const MAX_FLOOR = 100;
export const MIN_FLOOR = 0;

export const calculateMove = (currentFloor: number, buttonPressed: number): MoveResult => {
  let nextFloor = currentFloor;
  let rule = "";
  let effect: MoveResult['effectType'] = 'neutral';

  // Rule 1: Divisible by 7 (The Hitchhiker Rule)
  if (buttonPressed % 7 === 0) {
    nextFloor = 42;
    rule = "Дели се на 7? Отиваме на отговора на всичко (42).";
    effect = Math.abs(42 - currentFloor) > 20 ? 'chaos' : 'neutral';
  }
  // Rule 2: The Palindrome Trap (e.g., 11, 22, 33...)
  else if (buttonPressed > 10 && buttonPressed.toString() === buttonPressed.toString().split('').reverse().join('')) {
     nextFloor = currentFloor + 10;
     rule = "Огледално число! Отразяваме се нагоре (+10).";
     effect = 'bad';
  }
  // Rule 3: The "Zero" Endings (10, 20, 30...)
  else if (buttonPressed % 10 === 0) {
    const drop = buttonPressed / 10;
    nextFloor = currentFloor - drop;
    rule = `Числото завършва на 0. Слизаме с ${drop} етажа.`;
    effect = 'good';
  }
  // Rule 4: Parity Clash (Odd vs Even)
  else {
    const isCurrentEven = currentFloor % 2 === 0;
    const isButtonEven = buttonPressed % 2 === 0;

    if (isCurrentEven && !isButtonEven) {
      // Even Floor, Odd Button -> Small Drop
      nextFloor = currentFloor - 5;
      rule = "Четен етаж, нечетен бутон. Малък прогрес (-5).";
      effect = 'good';
    } else if (!isCurrentEven && isButtonEven) {
      // Odd Floor, Even Button -> Big Jump Up
      nextFloor = currentFloor + 15;
      rule = "Нечетен етаж, четен бутон. Наказание (+15)!";
      effect = 'bad';
    } else {
      // Matching Parity -> Annoying +1
      nextFloor = currentFloor + 1;
      rule = "Скучна симетрия. Качвам те с един етаж (+1).";
      effect = 'bad';
    }
  }

  // Boundary Checks
  if (nextFloor > MAX_FLOOR) {
    nextFloor = MAX_FLOOR;
    rule += " (Удари тавана)";
  }
  
  // Win Condition
  if (nextFloor <= MIN_FLOOR) {
    nextFloor = 0;
    return { nextFloor, ruleDescription: "Партер!", isWin: true, effectType: 'good' };
  }

  return { nextFloor, ruleDescription: rule, isWin: false, effectType: effect };
};