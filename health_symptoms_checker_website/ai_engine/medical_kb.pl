% Simple Prolog knowledge base (example rules)
% This file is a placeholder; SWI-Prolog integration would use this KB.

condition(common_cold) :- symptom(runny_nose), symptom(sore_throat).
condition(flu) :- symptom(fever), symptom(muscle_aches), symptom(chills).
condition(covid) :- symptom(loss_smell), symptom(loss_taste), symptom(fever).
