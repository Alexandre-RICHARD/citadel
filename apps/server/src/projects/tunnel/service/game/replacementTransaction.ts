import { Transaction, type TransactionOptions } from "sequelize";

/**
 * Les options d'une transaction qui supprime des lignes puis en réinsère (thèmes, tirage, équipes et membres d'une
 * partie). En REPEATABLE READ, le DELETE pose un verrou d'intervalle sur l'index de la partie, même sans ligne à
 * supprimer : deux présentateurs qui préparent chacun sa partie au même moment s'interbloquent alors à l'INSERT
 * (deadlock 1213, vu en e2e avec des tests en parallèle). READ_COMMITTED ne pose pas ces verrous
 */
export const REPLACEMENT_TRANSACTION: TransactionOptions = {
	isolationLevel: Transaction.ISOLATION_LEVELS.READ_COMMITTED,
};
