import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Image,
  ScrollView,
  ActivityIndicator,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import { Checkbox } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Colors from '../../Color';
import KvimLogo from '../../../assets/Kvim-logo.png';
import KvimLogoText from '../../../assets/Kvim-logo-text.png';
import KvimLogoIcon from '../../../assets/logo-icon.png';

const StaffLogin = () => {
  const [staffId, setStaffId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [staffIdError, setStaffIdError] = useState(null);
  const [passwordError, setPasswordError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();
  const passwordInputRef = useRef(null);

  const { height } = Dimensions.get('window');
  const isSmallScreen = height < 700;

  const handleStaffLogin = async () => {
    const trimmedStaffId = staffId.trim();
    const trimmedPassword = password.trim();

    if (!trimmedStaffId) {
      setStaffIdError('Staff ID or Email is required');
      return;
    }

    if (!trimmedPassword) {
      setPasswordError('Password is required');
      return;
    }

    setStaffIdError(null);
    setPasswordError(null);
    setIsLoading(true);

    try {
      // TODO: Integrate Staff Login API endpoint
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.topSection}>
            <View
              style={[
                styles.logoWrapper,
                isSmallScreen && styles.logoWrapperSmall,
              ]}
            >
              <Image
                source={KvimLogo}
                style={[styles.logo, isSmallScreen && styles.logoSmall]}
                resizeMode="contain"
              />
              <Image
                source={KvimLogoText}
                style={[
                  styles.logoText,
                  isSmallScreen && styles.logoTextSmall,
                ]}
                resizeMode="contain"
              />
            </View>

            <View
              style={[
                styles.formContainer,
                styles.shadowProp,
                isSmallScreen && styles.formContainerSmall,
              ]}
            >
              <View style={styles.formHeader}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>STAFF PORTAL</Text>
                </View>
                <Text
                  style={[
                    styles.heading,
                    isSmallScreen && styles.headingSmall,
                  ]}
                >
                  Staff Login
                </Text>
                <Text
                  style={[
                    styles.loginDetails,
                    isSmallScreen && styles.loginDetailsSmall,
                  ]}
                >
                  Sign in to your staff account
                </Text>
              </View>

              <View
                style={[
                  styles.inputContainer,
                  isSmallScreen && styles.inputContainerSmall,
                ]}
              >
                <Icon
                  name="id-badge"
                  size={responsiveFontSize(2.2)}
                  color={Colors.RedColorDark}
                  style={styles.icon}
                />
                <TextInput
                  style={[styles.input, isSmallScreen && styles.inputSmall]}
                  placeholder="Enter Staff ID or Email"
                  onChangeText={text => {
                    setStaffId(text);
                    if (staffIdError) setStaffIdError(null);
                  }}
                  value={staffId}
                  placeholderTextColor={Colors.Grey3F}
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                  returnKeyType="next"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {staffIdError && (
                <Text style={styles.errorText}>{staffIdError}</Text>
              )}

              <View
                style={[
                  styles.inputContainer,
                  isSmallScreen && styles.inputContainerSmall,
                ]}
              >
                <Icon
                  name="lock"
                  size={responsiveFontSize(2.2)}
                  color={Colors.RedColorDark}
                  style={styles.icon}
                />
                <TextInput
                  ref={passwordInputRef}
                  style={[styles.input, isSmallScreen && styles.inputSmall]}
                  placeholder="Enter Password"
                  secureTextEntry={!showPassword}
                  onChangeText={text => {
                    setPassword(text);
                    if (passwordError) setPasswordError(null);
                  }}
                  value={password}
                  placeholderTextColor={Colors.Grey3F}
                  returnKeyType="done"
                  onSubmitEditing={handleStaffLogin}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(prev => !prev)}
                  style={styles.visibilityButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Icon
                    name={showPassword ? 'eye' : 'eye-slash'}
                    size={responsiveFontSize(2.2)}
                    color={Colors.Grey3F}
                  />
                </TouchableOpacity>
              </View>
              {passwordError && (
                <Text style={styles.errorText}>{passwordError}</Text>
              )}

              <View style={styles.checkboxContainer}>
                <Checkbox.Android
                  status={rememberMe ? 'checked' : 'unchecked'}
                  onPress={() => setRememberMe(prev => !prev)}
                  color={Colors.RedColorDark}
                />
                <TouchableOpacity
                  onPress={() => setRememberMe(prev => !prev)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.rememberMeText}>Remember me</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                onPress={handleStaffLogin}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color={Colors.WhiteF} size="small" />
                ) : (
                  <Text style={styles.loginButtonText}>LOGIN</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.switchPortalButton}
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.7}
              >
                <Text style={styles.switchPortalText}>
                  Are you a student?{' '}
                  <Text style={styles.switchPortalLink}>Student Login</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            <Image
              source={KvimLogoIcon}
              style={styles.footerLogo}
              resizeMode="contain"
            />
            <Text style={styles.footerText}>KVIMIS Staff Portal</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.WhiteF,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(6),
    paddingVertical: responsiveHeight(3),
  },
  topSection: {
    alignItems: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    marginTop: responsiveHeight(2),
    marginBottom: responsiveHeight(3),
  },
  logoWrapperSmall: {
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(2),
  },
  logo: {
    width: responsiveWidth(24),
    height: responsiveWidth(24),
  },
  logoSmall: {
    width: responsiveWidth(20),
    height: responsiveWidth(20),
  },
  logoText: {
    width: responsiveWidth(55),
    height: responsiveHeight(5),
    marginTop: responsiveHeight(0.8),
  },
  logoTextSmall: {
    width: responsiveWidth(48),
    height: responsiveHeight(4),
  },
  formContainer: {
    width: '100%',
    backgroundColor: Colors.WhiteF,
    borderRadius: 16,
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(3),
  },
  formContainerSmall: {
    paddingVertical: responsiveHeight(2),
  },
  shadowProp: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  formHeader: {
    alignItems: 'center',
    marginBottom: responsiveHeight(2.5),
  },
  badge: {
    backgroundColor: '#FDECEC',
    paddingHorizontal: responsiveWidth(3.5),
    paddingVertical: responsiveHeight(0.5),
    borderRadius: 20,
    marginBottom: responsiveHeight(1),
  },
  badgeText: {
    color: Colors.RedColorDark,
    fontSize: responsiveFontSize(1.4),
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  heading: {
    fontSize: responsiveFontSize(2.8),
    fontWeight: '700',
    color: Colors.BlackF,
  },
  headingSmall: {
    fontSize: responsiveFontSize(2.4),
  },
  loginDetails: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.Grey3F,
    marginTop: responsiveHeight(0.4),
  },
  loginDetailsSmall: {
    fontSize: responsiveFontSize(1.5),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: responsiveWidth(3.5),
    height: responsiveHeight(6.2),
    marginBottom: responsiveHeight(1.4),
    backgroundColor: '#FAFAFA',
  },
  inputContainerSmall: {
    height: responsiveHeight(5.6),
  },
  icon: {
    marginRight: responsiveWidth(3),
    width: responsiveWidth(5.5),
    textAlign: 'center',
  },
  input: {
    flex: 1,
    fontSize: responsiveFontSize(1.8),
    color: Colors.BlackF,
  },
  inputSmall: {
    fontSize: responsiveFontSize(1.6),
  },
  visibilityButton: {
    paddingLeft: responsiveWidth(2),
  },
  errorText: {
    color: Colors.RedColorDark,
    fontSize: responsiveFontSize(1.5),
    marginTop: -responsiveHeight(0.8),
    marginBottom: responsiveHeight(1.2),
    marginLeft: responsiveWidth(1),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(2),
  },
  rememberMeText: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.Grey3F,
  },
  loginButton: {
    backgroundColor: Colors.RedColorDark,
    borderRadius: 10,
    height: responsiveHeight(6.2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: Colors.WhiteF,
    fontSize: responsiveFontSize(1.9),
    fontWeight: '700',
    letterSpacing: 1,
  },
  switchPortalButton: {
    marginTop: responsiveHeight(2),
    alignItems: 'center',
  },
  switchPortalText: {
    fontSize: responsiveFontSize(1.6),
    color: Colors.Grey3F,
  },
  switchPortalLink: {
    color: Colors.RedColorDark,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(2),
  },
  footerLogo: {
    width: responsiveWidth(5),
    height: responsiveWidth(5),
    marginRight: responsiveWidth(2),
  },
  footerText: {
    fontSize: responsiveFontSize(1.5),
    color: Colors.Grey3F,
  },
});

export default StaffLogin;

