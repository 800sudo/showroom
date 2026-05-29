class AppConfig {
  static const String apiBaseUrl = 'http://10.0.2.2:8000/api/v1';
  static const String showroomSlug = 'my-showroom';
  static const String storageUrl = 'http://10.0.2.2:8000/storage';

  static String get showroomUrl => '$apiBaseUrl/showroom/$showroomSlug';
}
