import PosController from './PosController'
import HeldCartController from './HeldCartController'
import TransactionController from './TransactionController'
import SalesReturnController from './SalesReturnController'
const Pos = {
    PosController: Object.assign(PosController, PosController),
HeldCartController: Object.assign(HeldCartController, HeldCartController),
TransactionController: Object.assign(TransactionController, TransactionController),
SalesReturnController: Object.assign(SalesReturnController, SalesReturnController),
}

export default Pos