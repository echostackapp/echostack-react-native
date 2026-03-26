require "json"
package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "echostack-react-native"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["repository"]
  s.license      = package["license"]
  s.authors      = "EchoStack"
  s.platforms    = { :ios => "14.0" }
  s.source       = { :git => "#{package["repository"]}.git", :tag => s.version }
  s.source_files = "ios/**/*.{h,m,mm,swift}"

  s.dependency "React-Core"
  # Native EchoStack SDK is embedded via SPM in the host app
end
