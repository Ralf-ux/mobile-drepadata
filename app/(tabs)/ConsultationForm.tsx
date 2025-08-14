import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  Switch, 
  Platform,
  Alert,
  Dimensions 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');

const ConsultationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 9;
  const [formData, setFormData] = useState({
    // Step 1
    fosa: '',
    fosa_other: '',
    region: '',
    district: '',
    diagnostic_date: new Date(),
    ipp: '',
    personnel: '',
    personnel_remplissant: '',
    poids: '',
    taille: '',
    referred: '',
    referred_from: '',
    referred_from_other: '',
    referred_for: '',

    // Step 2
    full_name: '',
    age: '',
    birth_date: new Date(),
    sex: '',
    quartier: '',
    lieu_dit: '',
    address: '',
    emergency_contact_name: '',
    emergency_contact_relation: '',
    emergency_contact_phone: '',
    patient_phone: '',
    patient_phone_number: '',
    lives_with: '',
    lien_avec_patient: '',
    insurance: '',
    support_group: '',
    group_name: '',
    appartient_groupe: '',
    nom_groupe_association: '',
    parents: '',
    sibling_rank: '',
    rang_fratrie: '',

    // Step 3
    sickle_type: '',
    diagnosis_age: '',
    diagnosis_circumstance: '',
    family_history: '',
    other_medical_history: '',
    autres_antecedents_medicaux: '',
    other_medical_history_details: '',
    previous_surgeries: '',
    chirurgies_anterieures: '',
    date_derniere_chirurgie: new Date(),
    cause_chirurgie: '',
    acide_folique_step3: '',
    nombre_crises_vaso: '',
    allergies: '',
    allergies_details: '',

    // Step 4
    vocs: '',
    hospitalizations: '',
    nombre_hospitalisations_3mois: '',
    hospitalization_cause: '',
    longest_hospitalization: '',
    hb_1: '',
    hb_2: '',
    hb_3: '',
    recent_hb: '',
    recent_hbf: '',
    recent_hbs: '',
    hbf_1: '',
    hbf_2: '',
    hbf_3: '',
    hbs_1: '',
    hbs_2: '',
    hbs_3: '',
    transfusion_reaction: '',
    reaction_types: [],
    reaction_type_other: '',
    allo_immunization: '',
    hyperviscosity: '',
    acute_chest_syndrome: '',
    acute_event: '',
    acute_event_details: '',
    stroke: '',
    priapism: '',
    leg_ulcer: '',
    cholecystectomy: '',
    asplenia: '',
    recommended_vaccines: [],
    drug_side_effects: '',

    // Step 5
    hydroxyurea: '',
    tolerance: '',
    hydroxyurea_reasons: '',
    hydroxyurea_dosage: '',
    posologie_hydroxyurea: '',
    folic_acid: '',
    penicillin: '',
    regular_transfusion: '',
    transfusion_type: '',
    type_transfusion_sanguine: '',
    transfusion_frequency: '',
    last_transfusion_date: new Date(),
    other_treatments: '',
    autres_traitements_specifiques: '',
    observance: [],

    // Step 6
    nfs_gb: '',
    nfs_hb: '',
    nfs_pqts: '',
    reticulocytes: '',
    microalbuminuria: '',
    hemolysis: '',
    gs_rh: '',
    imagerie_medical: '',
    ophtalmologie: '',
    consultations_specialisees: '',

    // Step 7
    impact_scolaire: '',
    participation_causeries: '',
    suivie_psychologique: '',
    education_therapeutique: '',
    consultation_psychologique: '',
    visite_domicile: '',
    soutien_social: '',
    soutien_social_options: [],
    impact_social: '',
    accompagnement_psychologique: '',
    famille_informee: '',
    plan_suivi_personnalise: '',
    date_prochaine_consultation: new Date(),

    // Step 8
    examens_avant_consultation: [''],
    evolution: '',
    education_therapeutique_step8: '',
    date_prochaine_consultation_plan: new Date(),

    // Step 9
    commentaires: '',
  });

  const [showDatePicker, setShowDatePicker] = useState({ field: '', visible: false });
  const [error, setError] = useState('');

  // Auto-calculate age and birth date
  useEffect(() => {
    if (formData.age && !isNaN(formData.age)) {
      const currentYear = new Date().getFullYear();
      const birthYear = currentYear - parseInt(formData.age);
      const newBirthDate = new Date(birthYear, 0, 1); // January 1st of birth year
      setFormData(prev => ({ ...prev, birth_date: newBirthDate }));
    }
  }, [formData.age]);

  useEffect(() => {
    if (formData.birth_date) {
      const currentDate = new Date();
      const birthDate = new Date(formData.birth_date);
      const ageInYears = Math.floor((currentDate.getTime() - birthDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      if (ageInYears !== parseInt(formData.age)) {
        setFormData(prev => ({ ...prev, age: ageInYears.toString() }));
      }
    }
  }, [formData.birth_date]);

  useEffect(() => {
    const parts: string[] = [];
    if (formData.quartier) parts.push(formData.quartier);
    if (formData.lieu_dit) parts.push(formData.lieu_dit);
    setFormData(prev => ({ ...prev, address: parts.join(', ') }));
  }, [formData.quartier, formData.lieu_dit]);

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleCheckbox = (key, value) => {
    const current = formData[key] || [];
    if (current.includes(value)) {
      updateFormData(key, current.filter(v => v !== value));
    } else {
      updateFormData(key, [...current, value]);
    }
  };

  const validateStep = () => {
    let valid = true;
    setError('');
    
    switch (currentStep) {
      case 1:
        if (!formData.fosa || !formData.region || !formData.district) {
          setError('Veuillez remplir tous les champs requis (FOSA, Région, District).');
          valid = false;
        }
        break;
      case 2:
        if (!formData.full_name || !formData.sex) {
          setError('Veuillez remplir tous les champs requis (Nom complet, Sexe).');
          valid = false;
        }
        break;
      case 3:
        if (!formData.sickle_type) {
          setError('Veuillez sélectionner le type de drépanocytose.');
          valid = false;
        }
        break;
      default:
        break;
    }
    
    return valid;
  };

  const nextStep = () => {
    if (validateStep() && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitForm = () => {
    if (validateStep()) {
      console.log('Form Data:', formData);
      Alert.alert(
        'Succès',
        'Consultation sauvegardée avec succès!',
        [{ text: 'OK' }]
      );
    }
  };

  const addExamen = () => {
    updateFormData('examens_avant_consultation', [...formData.examens_avant_consultation, '']);
  };

  const updateExamen = (index, value) => {
    const updated = [...formData.examens_avant_consultation];
    updated[index] = value;
    updateFormData('examens_avant_consultation', updated);
  };

  const removeExamen = (index) => {
    if (formData.examens_avant_consultation.length > 1) {
      const updated = formData.examens_avant_consultation.filter((_, i) => i !== index);
      updateFormData('examens_avant_consultation', updated);
    }
  };

  const renderDatePicker = (field, label, required = false) => {
    return (
      <View style={styles.formGroup}>
        <Text style={styles.label}>
          {label} {required && <Text style={styles.required}>*</Text>}
        </Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker({ field, visible: true })}
        >
          <Text style={styles.dateText}>
            {formData[field]?.toLocaleDateString() || 'Sélectionner date'}
          </Text>
        </TouchableOpacity>
        {showDatePicker.visible && showDatePicker.field === field && (
          <DateTimePicker
            value={formData[field] || new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
              setShowDatePicker({ field: '', visible: false });
              if (selectedDate) updateFormData(field, selectedDate);
            }}
          />
        )}
      </View>
    );
  };

  const renderCheckboxGroup = (key, options, label) => {
    return (
      <View style={styles.formGroup}>
        <Text style={styles.label}>{label}</Text>
        {options.map(option => (
          <View key={option} style={styles.checkboxItem}>
            <Switch
              value={(formData[key] || []).includes(option)}
              onValueChange={() => handleCheckbox(key, option)}
            />
            <Text style={styles.checkboxLabel}>{option}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderNumericFieldWithQuickOptions = (field, label, options, unit = '') => {
    return (
      <View style={styles.formGroup}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.quickOptionsContainer}>
          {options.map(option => (
            <TouchableOpacity
              key={option}
              style={[
                styles.quickOption,
                formData[field] === option.toString() && styles.quickOptionSelected
              ]}
              onPress={() => updateFormData(field, option.toString())}
            >
              <Text style={[
                styles.quickOptionText,
                formData[field] === option.toString() && styles.quickOptionTextSelected
              ]}>
                {option}{unit}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput
          style={styles.input}
          value={formData[field]}
          onChangeText={value => updateFormData(field, value)}
          placeholder={`Valeur exacte ${unit}`}
          keyboardType="numeric"
        />
      </View>
    );
  };

  const renderStep1 = () => (
    <View>
      <Text style={styles.stepTitle}>📋 Informations administratives</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>
          Structure de santé partenaire <Text style={styles.required}>*</Text>
        </Text>
        <Picker
          selectedValue={formData.fosa}
          onValueChange={value => updateFormData('fosa', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Centre Hospitalier Nicolas Barre" value="Centre Hospitalier Nicolas Barre" />
          <Picker.Item label="Centre Hospitalier d'Essos" value="Centre Hospitalier d'Essos" />
          <Picker.Item label="Hôpital de District de la Cite Verte" value="Hôpital de District de la Cite Verte" />
          <Picker.Item label="Hôpital Gynéco-Obstétrique et pédiatrique de Yaoundé" value="Hôpital Gynéco-Obstétrique et pédiatrique de Yaoundé" />
          <Picker.Item label="Hôpital Monseigneur Jean Zoa de Nkoldongo" value="Hôpital Monseigneur Jean Zoa de Nkoldongo" />
          <Picker.Item label="Hôpital Catholique Sainte Marie des Anges de Nkoabang" value="Hôpital Catholique Sainte Marie des Anges de Nkoabang" />
          <Picker.Item label="Hôpital Lanquintinie de Douala" value="Hôpital Lanquintinie de Douala " />
          <Picker.Item label="Hôpital Catholique Albert Legrand de Bonaberi" value="Hôpital Catholique Sainte Marie des Anges de Nkoabang" />
          <Picker.Item label="Fondation Padre Pio" value="Fondation Padre Pio"/>
          <Picker.Item label="Hôpital Ad Lucem se Bonamousadi" value="Hôpital Ad Lucem se Bonamousadi" />
          <Picker.Item label="Autres" value="Autres" />
        </Picker>
        {formData.fosa === 'Autres' && (
          <TextInput
            style={styles.input}
            placeholder="Veuillez préciser"
            value={formData.fosa_other}
            onChangeText={value => updateFormData('fosa_other', value)}
          />
        )}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Personnel remplissant le formulaire</Text>
        <Picker
          selectedValue={formData.personnel_remplissant}
          onValueChange={value => updateFormData('personnel_remplissant', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Médecin" value="Medecin" />
          <Picker.Item label="Infirmier" value="Infirmier" />
          <Picker.Item label="APS (Accompagnateur Psychosocial)" value="APS" />
          <Picker.Item label="Laborantin" value="Laborantin" />
          <Picker.Item label="Autres" value="Autres" />
        </Picker>
      </View>

      {renderNumericFieldWithQuickOptions('poids', 'Poids (kg)', [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100], ' kg')}

      {renderNumericFieldWithQuickOptions('taille', 'Taille (cm)', [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200], ' cm')}

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          Région <Text style={styles.required}>*</Text>
        </Text>
        <Picker
          selectedValue={formData.region}
          onValueChange={value => updateFormData('region', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Centre" value="Centre" />
          <Picker.Item label="Littoral" value="Littoral" />
          <Picker.Item label="Ouest" value="Ouest" />
          <Picker.Item label="Nord-Ouest" value="Nord-Ouest" />
          <Picker.Item label="Sud-Ouest" value="Sud-Ouest" />
          <Picker.Item label="Est" value="Est" />
          <Picker.Item label="Nord" value="Nord" />
          <Picker.Item label="Adamaoua" value="Adamaoua" />
          <Picker.Item label="Extrême-Nord" value="Extrême-Nord" />
          <Picker.Item label="Sud" value="Sud" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          District <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={formData.district}
          onChangeText={value => updateFormData('district', value)}
          placeholder="Entrer le district"
        />
      </View>

      {renderDatePicker('diagnostic_date', 'Date de diagnostic', true)}

      <View style={styles.formGroup}>
        <Text style={styles.label}>IPP</Text>
        <TextInput
          style={styles.input}
          value={formData.ipp}
          onChangeText={value => updateFormData('ipp', value)}
          placeholder="Numéro IPP"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Personnel médical</Text>
        <TextInput
          style={styles.input}
          value={formData.personnel}
          onChangeText={value => updateFormData('personnel', value)}
          placeholder="Nom du personnel médical"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Patient référé</Text>
        <Picker
          selectedValue={formData.referred}
          onValueChange={value => updateFormData('referred', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.referred === 'Oui' && (
        <>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Référé de</Text>
            <Picker
              selectedValue={formData.referred_from}
              onValueChange={value => updateFormData('referred_from', value)}
              style={styles.picker}
            >
              <Picker.Item label="--Sélectionner--" value="" />
              <Picker.Item label="Hôpital district" value="Hôpital district" />
              <Picker.Item label="Centre de santé" value="Centre de santé" />
              <Picker.Item label="Médecin privé" value="Médecin privé" />
              <Picker.Item label="Autres" value="Autres" />
            </Picker>
            {formData.referred_from === 'Autres' && (
              <TextInput
                style={styles.input}
                placeholder="Veuillez préciser"
                value={formData.referred_from_other}
                onChangeText={value => updateFormData('referred_from_other', value)}
              />
            )}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Référé pour</Text>
            <TextInput
              style={styles.input}
              value={formData.referred_for}
              onChangeText={value => updateFormData('referred_for', value)}
              placeholder="Motif de référence"
            />
          </View>
        </>
      )}
    </View>
  );

  const renderStep2 = () => (
    <View>
      <Text style={styles.stepTitle}>👤 Données démographiques</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>
          Nom et Prénom <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.input}
          value={formData.full_name}
          onChangeText={value => updateFormData('full_name', value)}
          placeholder="Nom complet du patient"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Âge</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={formData.age}
          onChangeText={value => updateFormData('age', value)}
          placeholder="Âge en années"
        />
      </View>

      {renderDatePicker('birth_date', 'Date de naissance')}

      <View style={styles.formGroup}>
        <Text style={styles.label}>
          Sexe <Text style={styles.required}>*</Text>
        </Text>
        <Picker
          selectedValue={formData.sex}
          onValueChange={value => updateFormData('sex', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Masculin" value="Masculin" />
          <Picker.Item label="Féminin" value="Féminin" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Lien avec le patient</Text>
        <Picker
          selectedValue={formData.lien_avec_patient}
          onValueChange={value => updateFormData('lien_avec_patient', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Père" value="Père" />
          <Picker.Item label="Mère" value="Mère" />
          <Picker.Item label="Grand-mère" value="Grand-mère" />
          <Picker.Item label="Grand-père" value="Grand-père" />
          <Picker.Item label="Frère" value="Frère" />
          <Picker.Item label="Sœur" value="Sœur" />
          <Picker.Item label="Oncle" value="Oncle" />
          <Picker.Item label="Tante" value="Tante" />
          <Picker.Item label="Autre" value="Autre" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Quartier</Text>
        <TextInput
          style={styles.input}
          value={formData.quartier}
          onChangeText={value => updateFormData('quartier', value)}
          placeholder="Nom du quartier"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Lieu-dit</Text>
        <TextInput
          style={styles.input}
          value={formData.lieu_dit}
          onChangeText={value => updateFormData('lieu_dit', value)}
          placeholder="Lieu-dit ou précision d'adresse"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Contact d'urgence - Nom</Text>
        <TextInput
          style={styles.input}
          value={formData.emergency_contact_name}
          onChangeText={value => updateFormData('emergency_contact_name', value)}
          placeholder="Nom du contact d'urgence"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Contact d'urgence - Relation</Text>
        <TextInput
          style={styles.input}
          value={formData.emergency_contact_relation}
          onChangeText={value => updateFormData('emergency_contact_relation', value)}
          placeholder="Relation (parent, ami, etc.)"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Contact d'urgence - Téléphone</Text>
        <TextInput
          style={styles.input}
          keyboardType="phone-pad"
          value={formData.emergency_contact_phone}
          onChangeText={value => updateFormData('emergency_contact_phone', value)}
          placeholder="Numéro de téléphone"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Téléphone du patient</Text>
        <TextInput
          style={styles.input}
          keyboardType="phone-pad"
          value={formData.patient_phone_number}
          onChangeText={value => updateFormData('patient_phone_number', value)}
          placeholder="Numéro de téléphone du patient"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Vit avec</Text>
        <TextInput
          style={styles.input}
          value={formData.lives_with}
          onChangeText={value => updateFormData('lives_with', value)}
          placeholder="Avec qui vit le patient"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Appartient à un groupe/Association</Text>
        <Picker
          selectedValue={formData.appartient_groupe}
          onValueChange={value => updateFormData('appartient_groupe', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.appartient_groupe === 'Oui' && (
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nom du groupe/Association</Text>
          <TextInput
            style={styles.input}
            value={formData.nom_groupe_association}
            onChangeText={value => updateFormData('nom_groupe_association', value)}
            placeholder="Nom du groupe ou association"
          />
        </View>
      )}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Rang dans la fratrie</Text>
        <Picker
          selectedValue={formData.rang_fratrie}
          onValueChange={value => updateFormData('rang_fratrie', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="1" value="1" />
          <Picker.Item label="2" value="2" />
          <Picker.Item label="3" value="3" />
          <Picker.Item label="4" value="4" />
          <Picker.Item label="5" value="5" />
          <Picker.Item label="6" value="6" />
          <Picker.Item label="7" value="7" />
          <Picker.Item label="8" value="8" />
          <Picker.Item label="9" value="9" />
          <Picker.Item label="10" value="10" />
          <Picker.Item label="11" value="11" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Assurance</Text>
        <Picker
          selectedValue={formData.insurance}
          onValueChange={value => updateFormData('insurance', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="CNPS" value="CNPS" />
          <Picker.Item label="CNAS" value="CNAS" />
          <Picker.Item label="Privée" value="Privée" />
          <Picker.Item label="Aucune" value="Aucune" />
        </Picker>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View>
      <Text style={styles.stepTitle}>🩺 Antécédents médicaux</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>
          Type de drépanocytose <Text style={styles.required}>*</Text>
        </Text>
        <Picker
          selectedValue={formData.sickle_type}
          onValueChange={value => updateFormData('sickle_type', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="SS" value="SS" />
          <Picker.Item label="SC" value="SC" />
          <Picker.Item label="Sβ⁰" value="Sβ⁰" />
          <Picker.Item label="Sβ⁺" value="Sβ⁺" />
          <Picker.Item label="Autre" value="Autre" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Âge au diagnostic</Text>
        <Picker
          selectedValue={formData.diagnosis_age}
          onValueChange={value => updateFormData('diagnosis_age', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="À la naissance" value="À la naissance" />
          <Picker.Item label="0-3 mois" value="0-3 mois" />
          <Picker.Item label="4-6 mois" value="4-6 mois" />
          <Picker.Item label="7-12 mois" value="7-12 mois" />
          <Picker.Item label="2-3 ans" value="2-3 ans" />
          <Picker.Item label="4-5 ans" value="4-5 ans" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Nombre total d'épisodes de crises vaso-occlusives (3 derniers mois)</Text>
        <Picker
          selectedValue={formData.nombre_crises_vaso}
          onValueChange={value => updateFormData('nombre_crises_vaso', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Aucune" value="Aucune" />
          <Picker.Item label="Moins de 2" value="Moins de 2" />
          <Picker.Item label="3-5" value="3-5" />
          <Picker.Item label="6-8" value="6-8" />
          <Picker.Item label="9-10" value="9-10" />
          <Picker.Item label="Plus de 10" value="Plus de 10" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Circonstances du diagnostic</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.diagnosis_circumstance}
          onChangeText={value => updateFormData('diagnosis_circumstance', value)}
          placeholder="Comment le diagnostic a été posé"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Antécédents familiaux</Text>
        <Picker
          selectedValue={formData.family_history}
          onValueChange={value => updateFormData('family_history', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
          <Picker.Item label="Inconnu" value="Inconnu" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Autres antécédents médicaux</Text>
        <Picker
          selectedValue={formData.autres_antecedents_medicaux}
          onValueChange={value => updateFormData('autres_antecedents_medicaux', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Néphropathie" value="Néphropathie" />
          <Picker.Item label="Cardiopathie" value="Cardiopathie" />
          <Picker.Item label="Méningite" value="Méningite" />
          <Picker.Item label="Autres" value="Autres" />
          <Picker.Item label="Aucun" value="Aucun" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Chirurgies antérieures</Text>
        <Picker
          selectedValue={formData.chirurgies_anterieures}
          onValueChange={value => updateFormData('chirurgies_anterieures', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.chirurgies_anterieures === 'Oui' && (
        <>
          {renderDatePicker('date_derniere_chirurgie', 'Date de la dernière chirurgie')}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Cause de chirurgie</Text>
            <TextInput
              style={styles.input}
              multiline
              numberOfLines={2}
              value={formData.cause_chirurgie}
              onChangeText={value => updateFormData('cause_chirurgie', value)}
              placeholder="Motif de la chirurgie"
            />
          </View>
        </>
      )}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Acide folique</Text>
        <Picker
          selectedValue={formData.acide_folique_step3}
          onValueChange={value => updateFormData('acide_folique_step3', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Allergies connues</Text>
        <Picker
          selectedValue={formData.allergies}
          onValueChange={value => updateFormData('allergies', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.allergies === 'Oui' && (
        <View style={styles.formGroup}>
          <Text style={styles.label}>Détails des allergies</Text>
          <TextInput
            style={styles.input}
            multiline
            numberOfLines={2}
            value={formData.allergies_details}
            onChangeText={value => updateFormData('allergies_details', value)}
            placeholder="Préciser les allergies"
          />
        </View>
      )}
    </View>
  );

  const renderStep4 = () => (
    <View>
      <Text style={styles.stepTitle}>🏥 Historique des complications</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Crises vaso-occlusives (par an)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={formData.vocs}
          onChangeText={value => updateFormData('vocs', value)}
          placeholder="Nombre moyen de crises par an"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Hospitalisations (par an)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={formData.hospitalizations}
          onChangeText={value => updateFormData('hospitalizations', value)}
          placeholder="Nombre d'hospitalisations par an"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Nombre total d'hospitalisations (3 derniers mois)</Text>
        <Picker
          selectedValue={formData.nombre_hospitalisations_3mois}
          onValueChange={value => updateFormData('nombre_hospitalisations_3mois', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="0" value="0" />
          <Picker.Item label="Moins de 2" value="Moins de 2" />
          <Picker.Item label="2-5" value="2-5" />
          <Picker.Item label="6-8" value="6-8" />
          <Picker.Item label="9-10" value="9-10" />
          <Picker.Item label="Plus de 10" value="Plus de 10" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Cause principale d'hospitalisation</Text>
        <Picker
          selectedValue={formData.hospitalization_cause}
          onValueChange={value => updateFormData('hospitalization_cause', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="CVO" value="CVO" />
          <Picker.Item label="Ostéomyélite" value="Ostéomyélite" />
          <Picker.Item label="STA" value="STA" />
          <Picker.Item label="Accès Palustre" value="Accès Palustre" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Plus longue hospitalisation (jours)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={formData.longest_hospitalization}
          onChangeText={value => updateFormData('longest_hospitalization', value)}
          placeholder="Durée en jours"
        />
      </View>

      {renderNumericFieldWithQuickOptions('recent_hb', 'Hémoglobine récente (g/dl)', [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], ' g/dl')}

      {renderNumericFieldWithQuickOptions('recent_hbf', 'HbF récente (%)', [5, 10, 15, 20, 25, 30, 35, 40, 45, 50], '%')}

      {renderNumericFieldWithQuickOptions('recent_hbs', 'HbS récente (%)', [50, 60, 70, 80, 90, 95], '%')}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Réaction transfusionnelle</Text>
        <Picker
          selectedValue={formData.transfusion_reaction}
          onValueChange={value => updateFormData('transfusion_reaction', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Syndrome thoracique aigu</Text>
        <Picker
          selectedValue={formData.acute_chest_syndrome}
          onValueChange={value => updateFormData('acute_chest_syndrome', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>AVC</Text>
        <Picker
          selectedValue={formData.stroke}
          onValueChange={value => updateFormData('stroke', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Priapisme</Text>
        <Picker
          selectedValue={formData.priapism}
          onValueChange={value => updateFormData('priapism', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
          <Picker.Item label="N/A" value="N/A" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Ulcères de jambe</Text>
        <Picker
          selectedValue={formData.leg_ulcer}
          onValueChange={value => updateFormData('leg_ulcer', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>
    </View>
  );

  const renderStep5 = () => (
    <View>
      <Text style={styles.stepTitle}>💊 Traitements actuels</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Hydroxyurée</Text>
        <Picker
          selectedValue={formData.hydroxyurea}
          onValueChange={value => updateFormData('hydroxyurea', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.hydroxyurea === 'Oui' && (
        <>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Tolérance</Text>
            <Picker
              selectedValue={formData.tolerance}
              onValueChange={value => updateFormData('tolerance', value)}
              style={styles.picker}
            >
              <Picker.Item label="--Sélectionner--" value="" />
              <Picker.Item label="Bonne tolérance" value="Bonne tolérance" />
              <Picker.Item label="Tolérance moyenne" value="Tolérance moyenne" />
              <Picker.Item label="Mauvaise tolérance" value="Mauvaise tolérance" />
            </Picker>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Posologie de l'hydroxyurée (mg/kg/jour)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={formData.posologie_hydroxyurea}
              onChangeText={value => updateFormData('posologie_hydroxyurea', value)}
              placeholder="Dosage en mg/kg/jour"
            />
          </View>
        </>
      )}

      {formData.hydroxyurea === 'Non' && (
        <View style={styles.formGroup}>
          <Text style={styles.label}>Raisons de non-utilisation de l'hydroxyurée</Text>
          <Picker
            selectedValue={formData.hydroxyurea_reasons}
            onValueChange={value => updateFormData('hydroxyurea_reasons', value)}
            style={styles.picker}
          >
            <Picker.Item label="--Sélectionner--" value="" />
            <Picker.Item label="Non disponible en pharmacie" value="Non disponible en pharmacie" />
            <Picker.Item label="Manque de moyens financiers" value="Manque de moyens financiers" />
            <Picker.Item label="Crainte des effets secondaires" value="Crainte des effets secondaires" />
            <Picker.Item label="Crainte de l'irrégularité dans l'approvisionnement du médicament" value="Crainte de l'irrégularité dans l'approvisionnement du médicament" />
            <Picker.Item label="Manque de conviction sur l'intérêt du médicament" value="Manque de conviction sur l'intérêt du médicament" />
            <Picker.Item label="Autre raison" value="Autre raison" />
          </Picker>
        </View>
      )}

      {renderCheckboxGroup('observance', [
        '1ère semaine',
        '2ème semaine', 
        '3ème semaine',
        '4ème semaine',
        '5ème semaine',
        '6ème semaine'
      ], 'Observance')}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Acide folique</Text>
        <Picker
          selectedValue={formData.folic_acid}
          onValueChange={value => updateFormData('folic_acid', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Pénicilline prophylactique</Text>
        <Picker
          selectedValue={formData.penicillin}
          onValueChange={value => updateFormData('penicillin', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Transfusion régulière</Text>
        <Picker
          selectedValue={formData.regular_transfusion}
          onValueChange={value => updateFormData('regular_transfusion', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.regular_transfusion === 'Oui' && (
        <>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Type de transfusion</Text>
            <Picker
              selectedValue={formData.transfusion_type}
              onValueChange={value => updateFormData('transfusion_type', value)}
              style={styles.picker}
            >
              <Picker.Item label="--Sélectionner--" value="" />
              <Picker.Item label="Simple" value="Simple" />
              <Picker.Item label="Échange" value="Échange" />
            </Picker>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Type de transfusion sanguine</Text>
            <Picker
              selectedValue={formData.type_transfusion_sanguine}
              onValueChange={value => updateFormData('type_transfusion_sanguine', value)}
              style={styles.picker}
            >
              <Picker.Item label="--Sélectionner--" value="" />
              <Picker.Item label="Sang Total" value="Sang Total" />
              <Picker.Item label="Sang fractionné" value="Sang fractionné" />
              <Picker.Item label="Autres" value="Autres" />
            </Picker>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Fréquence</Text>
            <TextInput
              style={styles.input}
              value={formData.transfusion_frequency}
              onChangeText={value => updateFormData('transfusion_frequency', value)}
              placeholder="Ex: Tous les 3 mois"
            />
          </View>

          {renderDatePicker('last_transfusion_date', 'Dernière transfusion')}
        </>
      )}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Autres traitements</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.other_treatments}
          onChangeText={value => updateFormData('other_treatments', value)}
          placeholder="Autres médicaments ou traitements"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Autres traitements spécifiques</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.autres_traitements_specifiques}
          onChangeText={value => updateFormData('autres_traitements_specifiques', value)}
          placeholder="Traitements spécifiques additionnels"
        />
      </View>
    </View>
  );

  const renderStep6 = () => (
    <View>
      <Text style={styles.stepTitle}>🔬 Examens complémentaires</Text>
      
      {renderNumericFieldWithQuickOptions('nfs_gb', 'NFS - GB (x10³/μL)', [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20], ' x10³/μL')}

      {renderNumericFieldWithQuickOptions('nfs_hb', 'NFS - Hb (g/dL)', [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], ' g/dL')}

      {renderNumericFieldWithQuickOptions('nfs_pqts', 'NFS - Plaquettes (x10³/μL)', [150, 200, 250, 300, 350, 400, 450, 500], ' x10³/μL')}

      {renderNumericFieldWithQuickOptions('reticulocytes', 'Réticulocytes (%)', [2, 5, 10, 15, 20, 25, 30], '%')}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Microalbuminurie</Text>
        <Picker
          selectedValue={formData.microalbuminuria}
          onValueChange={value => updateFormData('microalbuminuria', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Positive" value="Positive" />
          <Picker.Item label="Négative" value="Négative" />
          <Picker.Item label="Non fait" value="Non fait" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Marqueurs d'hémolyse</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={2}
          value={formData.hemolysis}
          onChangeText={value => updateFormData('hemolysis', value)}
          placeholder="LDH, bilirubine, haptoglobine..."
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Groupe sanguin - Rhésus</Text>
        <TextInput
          style={styles.input}
          value={formData.gs_rh}
          onChangeText={value => updateFormData('gs_rh', value)}
          placeholder="Ex: O+, A-, etc."
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Imagerie médicale</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.imagerie_medical}
          onChangeText={value => updateFormData('imagerie_medical', value)}
          placeholder="Échographie, radiographie, IRM, etc."
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Ophtalmologie</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={2}
          value={formData.ophtalmologie}
          onChangeText={value => updateFormData('ophtalmologie', value)}
          placeholder="Résultats de l'examen ophtalmologique"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Consultations spécialisées</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.consultations_specialisees}
          onChangeText={value => updateFormData('consultations_specialisees', value)}
          placeholder="Cardiologue, neurologue, néphrologue..."
        />
      </View>
    </View>
  );

  const renderStep7 = () => (
    <View>
      <Text style={styles.stepTitle}>📚 Impact psychosocial</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Impact scolaire/professionnel</Text>
        <Picker
          selectedValue={formData.impact_scolaire}
          onValueChange={value => updateFormData('impact_scolaire', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Aucun" value="Aucun" />
          <Picker.Item label="Léger" value="Léger" />
          <Picker.Item label="Modéré" value="Modéré" />
          <Picker.Item label="Sévère" value="Sévère" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Participation à des causeries éducatives</Text>
        <Picker
          selectedValue={formData.participation_causeries}
          onValueChange={value => updateFormData('participation_causeries', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Suivi psychologique</Text>
        <Picker
          selectedValue={formData.suivie_psychologique}
          onValueChange={value => updateFormData('suivie_psychologique', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Éducation thérapeutique</Text>
        <Picker
          selectedValue={formData.education_therapeutique}
          onValueChange={value => updateFormData('education_therapeutique', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Consultation psychologique</Text>
        <Picker
          selectedValue={formData.consultation_psychologique}
          onValueChange={value => updateFormData('consultation_psychologique', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Visite à domicile</Text>
        <Picker
          selectedValue={formData.visite_domicile}
          onValueChange={value => updateFormData('visite_domicile', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Soutien social</Text>
        <Picker
          selectedValue={formData.soutien_social}
          onValueChange={value => updateFormData('soutien_social', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      {formData.soutien_social === 'Oui' && (
        <View style={styles.formGroup}>
          <Text style={styles.label}>Options de soutien social</Text>
          {['Consultation sociale', 'Consultation gratuite', 'Médicament gratuit', 'Inscription gratuite à l\'école', 'Réduction des frais de transport'].map(option => (
            <View key={option} style={styles.checkboxItem}>
              <Switch
                value={(formData.soutien_social_options || []).includes(option)}
                onValueChange={() => handleCheckbox('soutien_social_options', option)}
              />
              <Text style={styles.checkboxLabel}>{option}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.formGroup}>
        <Text style={styles.label}>Impact Social</Text>
        <Picker
          selectedValue={formData.impact_social}
          onValueChange={value => updateFormData('impact_social', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Séparation" value="Séparation" />
          <Picker.Item label="Rejet" value="Rejet" />
          <Picker.Item label="Discrimination" value="Discrimination" />
          <Picker.Item label="Aucun" value="Aucun" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Accompagnement psychologique</Text>
        <Picker
          selectedValue={formData.accompagnement_psychologique}
          onValueChange={value => updateFormData('accompagnement_psychologique', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Non" value="Non" />
          <Picker.Item label="Nécessaire" value="Nécessaire" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Famille informée sur la maladie</Text>
        <Picker
          selectedValue={formData.famille_informee}
          onValueChange={value => updateFormData('famille_informee', value)}
          style={styles.picker}
        >
          <Picker.Item label="--Sélectionner--" value="" />
          <Picker.Item label="Oui" value="Oui" />
          <Picker.Item label="Partiellement" value="Partiellement" />
          <Picker.Item label="Non" value="Non" />
        </Picker>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Plan de suivi personnalisé</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={4}
          value={formData.plan_suivi_personnalise}
          onChangeText={value => updateFormData('plan_suivi_personnalise', value)}
          placeholder="Plan de suivi adapté au patient"
        />
      </View>

      {renderDatePicker('date_prochaine_consultation', 'Date de la prochaine consultation')}
    </View>
  );

  const renderStep8 = () => (
    <View>
      <Text style={styles.stepTitle}>📋 Plan de suivi</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Examens avant la prochaine consultation</Text>
        {formData.examens_avant_consultation.map((examen, index) => (
          <View key={index} style={styles.examenItem}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={examen}
              onChangeText={value => updateExamen(index, value)}
              placeholder="Nom de l'examen"
            />
            {formData.examens_avant_consultation.length > 1 && (
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeExamen(index)}
              >
                <Text style={styles.removeButtonText}>❌</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.addButton} onPress={addExamen}>
          <Text style={styles.addButtonText}>➕ Ajouter un examen</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Évolution depuis la dernière consultation</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={4}
          value={formData.evolution}
          onChangeText={value => updateFormData('evolution', value)}
          placeholder="Décrivez l'évolution du patient"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Éducation thérapeutique</Text>
        <TextInput
          style={styles.input}
          multiline
          numberOfLines={3}
          value={formData.education_therapeutique_step8}
          onChangeText={value => updateFormData('education_therapeutique_step8', value)}
          placeholder="Points d'éducation thérapeutique abordés"
        />
      </View>

      {renderDatePicker('date_prochaine_consultation_plan', 'Date prévue de la prochaine consultation')}
    </View>
  );

  const renderStep9 = () => (
    <View>
      <Text style={styles.stepTitle}>📝 Commentaires et observations</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Commentaires généraux</Text>
        <TextInput
          style={[styles.input, { minHeight: 120 }]}
          multiline
          numberOfLines={6}
          value={formData.commentaires}
          onChangeText={value => updateFormData('commentaires', value)}
          placeholder="Observations particulières, recommandations spéciales, notes importantes..."
        />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>📊 Résumé de la consultation</Text>
        <Text style={styles.summaryText}>Patient: {formData.full_name || 'Non renseigné'}</Text>
        <Text style={styles.summaryText}>Âge: {formData.age || 'Non renseigné'} ans</Text>
        <Text style={styles.summaryText}>Type: {formData.sickle_type || 'Non renseigné'}</Text>
        <Text style={styles.summaryText}>Structure: {formData.fosa || 'Non renseignée'}</Text>
        <Text style={styles.summaryText}>Hydroxyurée: {formData.hydroxyurea || 'Non renseigné'}</Text>
        <Text style={styles.summaryText}>Personnel: {formData.personnel_remplissant || 'Non renseigné'}</Text>
        <Text style={styles.summaryText}>Poids: {formData.poids || 'Non renseigné'} kg</Text>
        <Text style={styles.summaryText}>Taille: {formData.taille || 'Non renseigné'} cm</Text>
      </View>

      <View style={styles.warningCard}>
        <Text style={styles.warningTitle}>⚠️ Attention</Text>
        <Text style={styles.warningText}>
          Vérifiez toutes les informations avant de sauvegarder. 
          Cette consultation sera enregistrée dans le système.
        </Text>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      case 6: return renderStep6();
      case 7: return renderStep7();
      case 8: return renderStep8();
      case 9: return renderStep9();
      default: return null;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🩺 Formulaire de Consultation</Text>
        <Text style={styles.headerSubtitle}>Système de suivi médical pour patients atteints de drépanocytose</Text>
      </View>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View style={[styles.progressBar, { width: `${(currentStep / totalSteps) * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>Étape {currentStep} sur {totalSteps}</Text>
      </View>
      
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>❌ {error}</Text>
        </View>
      ) : null}
      
      <View style={styles.stepContainer}>
        {renderCurrentStep()}
      </View>
      
      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.button, 
            styles.secondaryButton, 
            currentStep === 1 && styles.disabledButton
          ]}
          onPress={prevStep}
          disabled={currentStep === 1}
        >
          <Text style={[styles.buttonText, currentStep === 1 && styles.disabledButtonText]}>
            ⬅️ Précédent
          </Text>
        </TouchableOpacity>
        
        {currentStep < totalSteps ? (
          <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={nextStep}>
            <Text style={styles.buttonText}>Suivant ➡️</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.successButton]} onPress={submitForm}>
            <Text style={styles.buttonText}>💾 Sauvegarder Consultation</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#dc3545',
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginTop: 8,
  },
  progressContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#e9ecef',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#dc3545',
    borderRadius: 4,
  },
  progressText: {
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  stepContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 20,
    color: '#dc3545',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#495057',
  },
  required: {
    color: '#dc3545',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
    fontSize: 16,
    color: '#495057',
  },
  picker: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  dateButton: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
  },
  dateText: {
    fontSize: 16,
    color: '#495057',
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkboxLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: '#495057',
  },
  quickOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  quickOption: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 4,
  },
  quickOptionSelected: {
    backgroundColor: '#dc3545',
  },
  quickOptionText: {
    fontSize: 14,
    color: '#495057',
  },
  quickOptionTextSelected: {
    color: 'white',
  },
  examenItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  removeButton: {
    marginLeft: 8,
    padding: 8,
  },
  removeButtonText: {
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#1976d2',
    marginBottom: 4,
  },
  warningCard: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#856404',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 40,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: width * 0.4,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#dc3545',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
  },
  successButton: {
    backgroundColor: '#28a745',
  },
  disabledButton: {
    backgroundColor: '#e9ecef',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButtonText: {
    color: '#adb5bd',
  },
  errorContainer: {
    backgroundColor: '#f8d7da',
    padding: 12,
    margin: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5c6cb',
  },
  errorText: {
    color: '#721c24',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default ConsultationForm;