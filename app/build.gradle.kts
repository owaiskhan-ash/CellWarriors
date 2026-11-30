plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.compose)
    alias(libs.plugins.kotlin.serialization)
}

android {
    namespace = "com.thepause.app"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.thepause.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "2.12.2"
    }

    signingConfigs {
        // The committed debug key. Fine for sideloading, and what AI Studio's
        // own publishing flow expects. It is public, so it must never be the
        // final key for a store listing.
        create("debugConfig") {
            storeFile = file("${rootDir}/debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }

        // A real upload key, when one is supplied. CI passes these four
        // properties from repository secrets; with none of them set this block
        // configures nothing and release keeps falling back to the debug key.
        val storePath = providers.gradleProperty("PAUSE_STORE_FILE").orNull
        if (storePath != null) {
            create("upload") {
                storeFile = file(storePath)
                storePassword = providers.gradleProperty("PAUSE_STORE_PASSWORD").orNull
                keyAlias = providers.gradleProperty("PAUSE_KEY_ALIAS").orNull
                keyPassword = providers.gradleProperty("PAUSE_KEY_PASSWORD").orNull
            }
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("debugConfig")
        }
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            // an upload key when one was supplied, the debug key otherwise
            signingConfig =
                if (providers.gradleProperty("PAUSE_STORE_FILE").isPresent)
                    signingConfigs.getByName("upload")
                else
                    signingConfigs.getByName("debugConfig")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    androidResources {
        noCompress += listOf("mp3")
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.compose.material.icons.extended)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.coil.compose)
    implementation(libs.kotlinx.serialization.json)
    implementation(libs.kotlinx.coroutines.android)

    debugImplementation(libs.androidx.compose.ui.tooling)
}
