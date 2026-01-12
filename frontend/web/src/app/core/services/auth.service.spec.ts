import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { provideRouter } from '@angular/router';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService, provideRouter([])]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store token', () => {
    const mockResponse = {
      accessToken: 'test-token',
      tokenType: 'Bearer',
      expiresIn: 3600
    };

    service.login({ email: 'test@example.com', password: 'password' }).subscribe(response => {
      expect(response.accessToken).toBe('test-token');
      expect(service.getToken()).toBe('test-token');
    });

    const req = httpMock.expectOne('http://localhost:8081/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should clear token on logout', () => {
    localStorage.setItem('auth_token', 'test-token');
    service.logout();
    expect(service.getToken()).toBeNull();
  });
});
