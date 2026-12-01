import AuthController from './AuthController'
import ProfileController from './ProfileController'
const Auth = {
    AuthController: Object.assign(AuthController, AuthController),
ProfileController: Object.assign(ProfileController, ProfileController),
}

export default Auth