'use client';

import { useCallback, useMemo, useReducer } from 'react';
import { firstError, type Validator } from '@/lib/form-validation';

/**
 * Generic, config-driven multi-step form state machine.
 *
 * Holds step index, field values, per-field errors (as i18n keys), touched
 * state, and a submitted flag. `next()` validates only the current step's fields
 * and refuses to advance while any are invalid; `back()`/`goTo()` move freely
 * among visited steps. Membership and (later) Contact both build on this — the
 * step/field/validator shape is passed in, nothing here is domain-specific.
 */

export interface FieldConfig {
  /** Key into the values record. */
  name: string;
  /** Run in order; the first failing one's i18n key becomes the field error. */
  validators?: Validator[];
}

export interface StepConfig {
  id: string;
  fields: FieldConfig[];
}

export type FormValues = Record<string, unknown>;
/** Field name → failing-rule i18n key. */
export type FormErrors = Record<string, string | undefined>;

interface State {
  step: number;
  maxVisited: number;
  values: FormValues;
  errors: FormErrors;
  touched: Record<string, boolean>;
  submitted: boolean;
}

type Action =
  | { type: 'setValue'; name: string; value: unknown }
  | { type: 'fail'; errors: FormErrors; names: string[] }
  | { type: 'advance'; lastStep: number }
  | { type: 'back' }
  | { type: 'goTo'; step: number }
  | { type: 'submitted' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setValue':
      return {
        ...state,
        values: { ...state.values, [action.name]: action.value },
        // Clear a field's error as the user edits it.
        errors: { ...state.errors, [action.name]: undefined },
      };
    case 'fail': {
      const touched = { ...state.touched };
      for (const name of action.names) touched[name] = true;
      return { ...state, errors: { ...state.errors, ...action.errors }, touched };
    }
    case 'advance': {
      const step = Math.min(state.step + 1, action.lastStep);
      return { ...state, step, maxVisited: Math.max(state.maxVisited, step) };
    }
    case 'back':
      return { ...state, step: Math.max(state.step - 1, 0) };
    case 'goTo':
      return { ...state, step: action.step };
    case 'submitted':
      return { ...state, submitted: true };
    default:
      return state;
  }
}

export function useMultiStepForm(steps: StepConfig[], initialValues: FormValues) {
  const [state, dispatch] = useReducer(reducer, {
    step: 0,
    maxVisited: 0,
    values: initialValues,
    errors: {},
    touched: {},
    submitted: false,
  });

  const lastStep = steps.length - 1;

  const validateStep = useCallback(
    (stepIndex: number, values: FormValues): FormErrors => {
      const errors: FormErrors = {};
      for (const field of steps[stepIndex].fields) {
        if (field.validators?.length) {
          const err = firstError(values[field.name], field.validators);
          if (err) errors[field.name] = err;
        }
      }
      return errors;
    },
    [steps],
  );

  const setValue = useCallback((name: string, value: unknown) => {
    dispatch({ type: 'setValue', name, value });
  }, []);

  const next = useCallback((): boolean => {
    const errors = validateStep(state.step, state.values);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'fail', errors, names: steps[state.step].fields.map((f) => f.name) });
      return false;
    }
    dispatch({ type: 'advance', lastStep });
    return true;
  }, [state.step, state.values, steps, validateStep, lastStep]);

  const back = useCallback(() => dispatch({ type: 'back' }), []);

  /** Only allow jumping to an already-visited step. */
  const goTo = useCallback(
    (step: number) => {
      if (step <= state.maxVisited && step >= 0) dispatch({ type: 'goTo', step });
    },
    [state.maxVisited],
  );

  const submit = useCallback((): boolean => {
    // Re-validate every step, not just the review step. goTo() lets the user jump
    // back to any visited step and edit it (which clears that field's error), so a
    // required field could be blanked after it was first passed. Submitting must
    // re-gate the whole form and bounce to the first step that now fails.
    for (let i = 0; i < steps.length; i++) {
      const errors = validateStep(i, state.values);
      if (Object.keys(errors).length > 0) {
        dispatch({ type: 'fail', errors, names: steps[i].fields.map((f) => f.name) });
        dispatch({ type: 'goTo', step: i });
        return false;
      }
    }
    dispatch({ type: 'submitted' });
    return true;
  }, [state.values, steps, validateStep]);

  const isFirst = state.step === 0;
  const isLast = state.step === lastStep;

  return useMemo(
    () => ({ state, setValue, next, back, goTo, submit, isFirst, isLast, lastStep }),
    [state, setValue, next, back, goTo, submit, isFirst, isLast, lastStep],
  );
}
