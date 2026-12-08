
class LoginDataClass {

    // Positive test data
    static getPositiveData() {
        return [
            {
                username: 'standard_user',
                password: 'secret_sauce',
                scenario: 'Valid login'
            }
        ];
    }

    // Negative test data
    static getNegativeData() {
        return [
            {
                username: 'invalid_user',
                password: 'wrong_password',
                scenario: 'Invalid username and password'
            },
            {
                username: '',
                password: 'secret_sauce',
                scenario: 'Empty username'
            },
            {
                username: 'standard_user',
                password: '',
                scenario: 'Empty password'
            },
            {
                username: 'locked_out_user',
                password: 'secret_sauce',
                scenario: 'Locked user login'
            }
        ];
    }

    // Boundary test data
    static getBoundaryData() {
        return [
            {
                username: 'a',
                password: 'a',
                scenario: 'Minimum length input'
            },
            {
                username: 'a'.repeat(255),
                password: 'a'.repeat(255),
                scenario: 'Maximum length input'
            },
            {
                username: 'a'.repeat(256),
                password: 'a'.repeat(256),
                scenario: 'Beyond maximum length input'
            },
            {
                username: ' standard_user ',
                password: ' secret_sauce ',
                scenario: 'Leading and trailing spaces'
            }
        ];
    }

    // SQL Injection test data
    static getSQLInjectionData() {
        return [
            {
                username: "' OR '1'='1",
                password: 'anything',
                scenario: 'Basic SQL injection'
            },
            {
                username: "admin' --",
                password: 'anything',
                scenario: 'SQL comment injection'
            },
            {
                username: "' OR 1=1 --",
                password: 'anything',
                scenario: 'Boolean-based SQL injection'
            },
            {
                username: "'; DROP TABLE users; --",
                password: 'anything',
                scenario: 'SQL command injection string'
            }
        ];
    }

    // Security-related test data
    static getSecurityData() {
        return [
            {
                username: '<script>alert(1)</script>',
                password: 'secret_sauce',
                scenario: 'XSS injection in username'
            },
            {
                username: 'standard_user',
                password: '<script>alert(1)</script>',
                scenario: 'XSS injection in password'
            },
            {
                username: '../../etc/passwd',
                password: 'anything',
                scenario: 'Path traversal string'
            },
            {
                username: 'standard_user',
                password: 'password\u0000test',
                scenario: 'Null character input'
            },
            {
                username: 'admin',
                password: 'A'.repeat(10000),
                scenario: 'Extremely long password'
            }
        ];
    }
}

module.exports = LoginDataClass;
